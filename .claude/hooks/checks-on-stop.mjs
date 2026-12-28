#!/usr/bin/env node
// Stop: before finishing, type check changed code, make sure every kit component has a docs
// page, and ask for an anti-ai-slop-reviewer run if texts or styles changed since the last one.
// The agent marks a review by touching .claude/.state/slop-reviewed.
import { execSync } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { feedback, projectDir, readPayload } from './lib.mjs'

const payload = await readPayload()
if (payload.stop_hook_active) process.exit(0) // never loop

const root = projectDir(payload)
let status = ''
try {
  status = execSync('git status --porcelain --untracked-files=all', { cwd: root, encoding: 'utf8' })
} catch {
  process.exit(0)
}

const changed = status
  .split('\n')
  .filter(Boolean)
  .map((line) => line.slice(3).split(' -> ').pop().replace(/^"|"$/g, ''))
const messages = []

if (changed.some((f) => /^(src|kit)\/|^astro\.config\.mjs$|^tsconfig\.json$/.test(f))) {
  try {
    execSync('node_modules/.bin/astro check', {
      cwd: root,
      encoding: 'utf8',
      stdio: 'pipe',
      timeout: 100_000
    })
  } catch (error) {
    const output = `${error.stdout ?? ''}${error.stderr ?? ''}`.trim().split('\n')
    messages.push('The type check failed. Fix this before finishing:', ...output.slice(-40))
  }
}

if (changed.some((f) => /^(kit|src\/content)\//.test(f))) {
  const components = path.join(root, 'kit/react/src/components/UI')
  const pages = path.join(root, 'src/content/docs/docs/components')
  const read = (dir, extension) => fs.readdirSync(dir).filter((f) => f.endsWith(extension))
  const docs = read(pages, '.mdx')
    .map((f) => fs.readFileSync(path.join(pages, f), 'utf8'))
    .join('\n')
  const missing = read(components, '.tsx')
    .map((f) => f.slice(0, -4))
    .filter((name) => !docs.includes(`<ComponentCode name="${name}" />`))
  if (missing.length) {
    messages.push(
      `These kit components have no docs page: ${missing.join(', ')}. Add one with the component-docs skill.`
    )
  }
}

const modified = (file) => {
  try {
    return fs.statSync(path.join(root, file)).mtimeMs
  } catch {
    return 0 // deleted, or never reviewed
  }
}
const reviewedAt = modified('.claude/.state/slop-reviewed')
const unreviewed = changed.filter(
  (f) =>
    /^(README\.md|(src|kit)\/.*\.(astro|tsx?|css|mdx?|vue|svelte))$/.test(f) &&
    modified(f) > reviewedAt
)
if (unreviewed.length) {
  messages.push(
    'These files changed since the last slop review. Run the anti-ai-slop-reviewer agent on them, check its fixes, and tell the user what it changed:',
    ...unreviewed.slice(0, 30).map((f) => `  - ${f}`)
  )
}

if (messages.length) feedback(messages)
