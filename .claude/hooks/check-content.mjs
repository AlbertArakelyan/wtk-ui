#!/usr/bin/env node
// PostToolUse(Edit|Write): a quick automatic check of texts, styles and kit files. It doesn't
// block, the feedback goes back to Claude to fix. The anti-ai-slop-reviewer does the full review.
// Run it by hand on any files: node .claude/hooks/check-content.mjs src/pages/about.astro ...
import fs from 'node:fs'
import path from 'node:path'
import { feedback, projectDir, readPayload, relativePath } from './lib.mjs'

// Figure dash, en dash, em dash, horizontal bar, two- and three-em dash.
const DASHES = /[\u2012-\u2015\u2E3A\u2E3B]/
const SLOP =
  /\b(seamless(ly)?|empower(s|ing)?|elevate[sd]?|unleash|supercharge|delve|dive into|robust|cutting-edge|state-of-the-art|game-?changer|revolutioni[sz]e|effortless(ly)?|harness|leverage|utili[sz]e|facilitate|streamline|tailored|curated|crafted|holistic|comprehensive|intuitive|vibrant|tapestry|embark|blazing(ly)?|furthermore|moreover|like never before|look no further|say goodbye to|we're thrilled|in today's world)\b/i

const STYLE = [
  [/\bbg-(linear|gradient|radial|conic)-[\w[\]/-]+|(linear|radial|conic)-gradient\(/, 'gradient: use a flat token color'],
  [/\bbg-clip-text\b|background-clip:\s*text/, 'gradient text: use a text token'],
  [/\bbackdrop-[\w-]+|backdrop-filter|\bblur-[\w[\]-]+|filter:\s*blur/, 'blur or glass effect: use a solid surface'],
  [/\b(mix-blend|saturate|hue-rotate)-[\w-]+|mix-blend-mode/, 'blend or filter effect: remove it'],
  [/\bshadow-\[|\bshadow-(accent|danger|success|warning)|\bdrop-shadow-[\w[\]-]+|text-shadow/, 'glow or colored shadow: remove it'],
  [/\banimate-(?!spin\b)[\w[\]-]+|@keyframes/, 'animation: remove it'],
  [/\b(hover|group-hover):-?(scale|rotate|translate)-/, 'moving hover effect: use a stronger fill'],
  [/\bhyphens-(auto|manual)\b|hyphens:\s*(auto|manual)/, 'automatic hyphenation: remove it'],
  [/\btext-\[|\btext-(xs|sm|lg|xl)\b/, 'text size outside the scale: use text-caption, text-body, text-title-4 and so on'],
  [/(?<![\w-])(dark|light):[\w[-]+/, 'dark: or light: variant: tokens switch on their own'],
  [
    /\b(bg|text|border|ring|fill|stroke|outline|divide)-(slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-\d+/,
    'Tailwind palette color: use a token'
  ]
]
const RAW_COLOR =
  /(?<=["'`[:\s(])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])|\b(rgba?|hsla?|oklch)\(/i
// The only places that define raw colors.
const COLOR_SOURCES = ['kit/react/src/assets/theme.css', 'src/styles/docs.css']

/** Blanks out code in Markdown, so only the prose is checked. Keeps the line numbers. */
function proseLines(source) {
  let inFence = false
  return source.split('\n').map((line) => {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence
      return ''
    }
    if (inFence || /^import\b/.test(line)) return ''
    return line.replace(/`[^`]*`/g, '').replace(/https?:\/\/\S+/g, '')
  })
}

function check(rel, source) {
  const problems = []
  const isMarkdown = /^(README\.md|src\/.*\.mdx?)$/.test(rel)
  const isCode = /^(src|kit)\/.*\.(astro|tsx?|css|vue|svelte)$/.test(rel)
  if (!isMarkdown && !isCode) return problems

  const lines = isMarkdown ? proseLines(source) : source.split('\n')
  lines.forEach((line, i) => {
    const add = (text) => problems.push(`${rel}:${i + 1} ${text}`)

    if (DASHES.test(line)) add('dash: rewrite with a period, comma, colon or parentheses')
    if (/[\u2192\u21D2\u279C]/.test(line)) add('arrow symbol: use words')
    if (/[\u{1F300}-\u{1FAFF}\u{2728}\u{2705}\u{274C}]/u.test(line)) add('emoji: remove it')
    const slop = line.match(SLOP)
    if (slop) add(`"${slop[0]}": use a plain word`)

    if (isMarkdown) {
      if (/\w -{1,2} \w/.test(line)) add('hyphen used as a dash: rewrite the sentence')
      if (/!{2,}|\?!|!\?/.test(line)) add('stacked punctuation: use one calm sentence')
      return
    }

    // Comments explain the rules, so they may name what is not allowed.
    if (/^\s*(\/\/|\/?\*)/.test(line)) return
    if (!COLOR_SOURCES.includes(rel)) {
      for (const [pattern, message] of STYLE) {
        const match = line.match(pattern)
        if (match) add(`"${match[0]}" ${message}`)
      }
      const color = line.match(RAW_COLOR)
      if (color) add(`raw color "${color[0]}": use a token from theme.css`)
    }

    const specifier = rel.startsWith('kit/react/') && line.match(/\bfrom ['"]([^'"]+)['"]/)?.[1]
    if (specifier && !/^(\.|react$|lucide-react$|tailwindcss$)/.test(specifier)) {
      add(`import from "${specifier}": kit files only use react, lucide-react and each other`)
    }
  })
  return problems
}

const manual = process.argv.slice(2)
const payload = manual.length ? {} : await readPayload()
const root = projectDir(payload)
const files = manual.length ? manual : [payload.tool_input?.file_path].filter(Boolean)

const problems = files.flatMap((file) => {
  const rel = relativePath(String(file), root)
  try {
    return check(rel, fs.readFileSync(path.resolve(root, String(file)), 'utf8'))
  } catch {
    return []
  }
})

if (problems.length) {
  feedback([
    'Content check (CLAUDE.md "Writing" and "Design"):',
    ...problems.slice(0, 25).map((p) => `  - ${p}`),
    problems.length > 25 && `  and ${problems.length - 25} more`,
    'Fix these. If one is a false alarm, leave it and say so.'
  ])
}
