import { getKitFile } from './kit'

export type ColorToken = { name: string; dark: string; light: string }
export type ColorGroup = { title: string; tokens: ColorToken[] }

/** Reads the color tokens, their groups and both mode values out of theme.css. */
export function getColorGroups(): ColorGroup[] {
  const { code } = getKitFile('react', 'src/assets/theme.css')
  const [darkPart, lightPart] = code.split(":root[data-theme='light'] {")
  const light = new Map(
    [...lightPart.matchAll(/--color-([\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2]])
  )

  const groups: ColorGroup[] = []
  const themeBlock = darkPart.slice(darkPart.indexOf('@theme {'))
  for (const m of themeBlock.matchAll(/\/\*\s*([^.*]+)|--color-([\w-]+):\s*([^;]+);/g)) {
    const [, title, name, dark] = m
    if (title) groups.push({ title: title.trim(), tokens: [] })
    else groups.at(-1)?.tokens.push({ name, dark, light: light.get(name) ?? dark })
  }
  return groups.filter((g) => g.tokens.length > 0)
}
