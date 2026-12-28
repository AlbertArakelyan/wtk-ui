// Reads the files in /kit as text. The code blocks, the zip and the colors page all use
// this, and the demos import the same files, so nothing on the site is a second copy.

const kitFiles = import.meta.glob<string>('/kit/**/*.{ts,tsx,css}', {
  query: '?raw',
  import: 'default',
  eager: true
})

const demoFiles = import.meta.glob<string>('/src/demos/*.tsx', {
  query: '?raw',
  import: 'default',
  eager: true
})

/** Every framework needs a folder in /kit with the same name as its id. */
export const frameworks = [{ id: 'react', label: 'React' }] as const

export type FrameworkId = (typeof frameworks)[number]['id']

export type KitFile = {
  /** Where the file goes in the user's project, like "src/components/UI/Button.tsx". */
  path: string
  code: string
}

/** All files of a framework, laid out like the user's project. */
export function getKitFiles(framework: FrameworkId): KitFile[] {
  const root = `/kit/${framework}/`
  return Object.entries(kitFiles)
    .filter(([path]) => path.startsWith(root))
    .map(([path, code]) => ({ path: path.slice(root.length), code }))
}

export function getKitFile(framework: FrameworkId, path: string): KitFile {
  const file = getKitFiles(framework).find((f) => f.path === path)
  if (!file) throw new Error(`No file "${path}" in kit/${framework}`)
  return file
}

/** Finds a component file by name, or nothing if the framework doesn't have it yet. */
export function findComponent(framework: FrameworkId, name: string): KitFile | undefined {
  return getKitFiles(framework).find((f) =>
    new RegExp(`^src/components/(UI/)?${name}\\.\\w+$`).test(f.path)
  )
}

const importPattern = /from ['"]([^'"]+)['"]/g

function importsOf(file: KitFile): string[] {
  return [...file.code.matchAll(importPattern)].map((m) => m[1])
}

/** The other kit files a file needs, including what those files need. */
export function getDependencies(framework: FrameworkId, file: KitFile): KitFile[] {
  const files = getKitFiles(framework)
  const found = new Map<string, KitFile>()

  const visit = (current: KitFile): void => {
    for (const specifier of importsOf(current)) {
      if (!specifier.startsWith('.')) continue
      const target = new URL(specifier, `file:///${current.path}`).pathname.slice(1)
      const match = files.find((f) => f.path.replace(/\.\w+$/, '') === target)
      if (!match) throw new Error(`${current.path} imports "${specifier}", which is not in the kit`)
      if (match.path === file.path || found.has(match.path)) continue
      found.set(match.path, match)
      visit(match)
    }
  }

  visit(file)
  return [...found.values()]
}

/** npm packages the files import, apart from the framework itself. */
export function getPackages(files: KitFile[], framework: FrameworkId): string[] {
  const packages = files.flatMap(importsOf).filter((s) => !s.startsWith('.') && s !== framework)
  return [...new Set(packages)]
}

/** The source of a demo, with imports as they look from the user's src/App.tsx. */
export function getDemoCode(name: string): string {
  const code = demoFiles[`/src/demos/${name}.tsx`]
  if (!code) throw new Error(`No demo "${name}" in src/demos`)
  return code.replaceAll("'@/", "'./").trim()
}
