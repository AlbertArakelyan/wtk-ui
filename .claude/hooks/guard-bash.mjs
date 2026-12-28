#!/usr/bin/env node
// PreToolUse(Bash): the project uses yarn only.
import { feedback, readPayload } from './lib.mjs'

const { tool_input: input = {} } = await readPayload()
const segments = String(input.command ?? '')
  .split(/&&|\|\||;|\||\n/)
  .map((s) => s.trim())

for (const segment of segments) {
  if (/^(npm\s+(install|i|add|ci)|pnpm\s+(add|install|i)|bun\s+(add|install|i))\b/.test(segment)) {
    feedback([
      `Blocked: "${segment}"`,
      'This project uses yarn. Install with `yarn`, add packages with `yarn add <package>`.'
    ])
  }
}
