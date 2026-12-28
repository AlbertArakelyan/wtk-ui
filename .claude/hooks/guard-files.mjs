#!/usr/bin/env node
// PreToolUse(Edit|Write): no edits to generated files, no second lockfile, no barrel files in the kit.
import { feedback, projectDir, readPayload, relativePath } from './lib.mjs'

const payload = await readPayload()
const file = String(payload.tool_input?.file_path ?? '')
if (!file) process.exit(0)
const rel = relativePath(file, projectDir(payload))

if (/^(dist|\.astro|node_modules)\//.test(rel)) {
  feedback([`Blocked: ${rel} is generated or installed. Change the source instead.`])
}
if (/^(package-lock\.json|pnpm-lock\.yaml|bun\.lockb?)$/.test(rel)) {
  feedback([`Blocked: ${rel}. This project uses yarn (yarn.lock) only.`])
}
if (/^kit\/.*\/index\.(ts|tsx|js)$/.test(rel)) {
  feedback([`Blocked: ${rel}. The kit has no index files. People import each component from its own file.`])
}
