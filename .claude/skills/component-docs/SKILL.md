---
name: component-docs
description: How to write the docs page and live demos of a WTK UI component. Use when adding or changing a page in src/content/docs/docs/components/ or a file in src/demos/, and whenever a kit component's props or behavior change.
---

# Component pages and demos

Every component in `kit/react/src/components/UI/` has one page. The Stop hook reports missing ones.

## Demos: `src/demos/{Component}{What}.tsx`

One file per demo, like `ButtonVariants.tsx`. The same file is the live preview and the code shown next to it.

```tsx
import { useState } from 'react'
import { Toggle } from '@/components/UI/Toggle'

export function ToggleBasic() {
  const [checked, setChecked] = useState(true)

  return <Toggle label="Notifications" checked={checked} onCheckedChange={setChecked} />
}
```

- A named export with the same name as the file.
- Import kit files through `@/`. The page shows them as `./components/...`, the way they look from the reader's `src/App.tsx`.
- Show one idea per demo, with short, believable content. No lorem ipsum.
- Import only what a reader has too: `react`, `lucide-react` and the kit.
- It must render on a server.
- Same code style as the kit: single quotes, no semicolons, 2 spaces.

## Page: `src/content/docs/docs/components/{kebab-case}.mdx`

```mdx
---
title: Toggle
description: An on and off switch.
---

import ComponentCode from '../../../../components/docs/ComponentCode.astro'
import Example from '../../../../components/docs/Example.astro'
import { ToggleBasic } from '../../../../demos/ToggleBasic'

## Example

One or two sentences on how to use it.

<Example name="ToggleBasic">
  <ToggleBasic client:visible />
</Example>

## Code

<ComponentCode name="Toggle" />

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked` | `boolean` | Required | Whether it is on |

It also takes the native props of a `button`.
```

- **Pass the demo twice:** its name to `Example`, and the component itself as the child. Astro can only make a component interactive when the page imports it directly. If the two don't match, the page shows the wrong code.
- `description` is one short sentence. It also appears on the landing page and in the docs overview.
- `ComponentCode` finds the file, everything it imports and the npm packages on its own. Never paste component code into a page.
- The props table lists only the component's own props. Take names, types and defaults from the code. Write "Required" in the Default column where it applies.
- A file with two components gets one `###` heading and table for each (see `sidebar.mdx`).
- The sidebar and the component lists update on their own, sorted by name.

## If the demo opens a dialog

`src/styles/docs.css` lifts the page content above Starlight's header while a `[role='dialog']` is open inside a preview. Other things that cover the page need the same treatment there.

## If a preview looks different from the landing page

Starlight pages don't load Tailwind's Preflight. The parts the kit needs are in `.kit-preview` in `src/styles/docs.css`. When a component uses a new kind of element (a `table`, a `select`), its reset may have to be added there.

## Check

1. `yarn typecheck` and `yarn build`.
2. Look at the page in dark and light mode and at phone width, and use the demo with the keyboard.
3. Run the `kit-reviewer` and `anti-ai-slop-reviewer` agents.
4. If the number of components changed, look for counts in the texts: `grep -rnE "\b[0-9]+ components" src README.md`. Leave old blog posts as they are.
