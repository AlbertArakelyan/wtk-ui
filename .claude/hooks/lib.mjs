// Shared helpers for the WTK UI hooks.
// Hooks get a JSON payload on stdin. Exit code 2 sends stderr back to Claude:
// PreToolUse blocks the call, PostToolUse and Stop give feedback to act on.
import path from 'node:path'

export async function readPayload() {
  let raw = ''
  for await (const chunk of process.stdin) raw += chunk
  try {
    return JSON.parse(raw || '{}')
  } catch {
    return {}
  }
}

export function feedback(lines) {
  process.stderr.write(lines.filter(Boolean).join('\n') + '\n')
  process.exit(2)
}

export function projectDir(payload) {
  return process.env.CLAUDE_PROJECT_DIR || payload.cwd || process.cwd()
}

/** Path of a file from the project root, with forward slashes. */
export function relativePath(file, root) {
  return path.relative(root, path.resolve(root, file)).split(path.sep).join('/')
}
