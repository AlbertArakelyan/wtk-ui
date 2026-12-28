---
paths:
  - "kit/**/*"
---

# Kit files

People paste these files into their own projects. Read the `kit-component` skill before changing one.

- This is the official copy of the components. The site, the code blocks and the zip all read from here.
- Import only `react`, `lucide-react` and other kit files, by relative path. Never site code or the `@/` alias.
- Paths inside `kit/react/` are the paths in the user's project. Moving a file changes the setup guide.
- Components must render on a server. No `window`, `document` or `localStorage` while rendering.
- Use only tokens from `theme.css`. No raw colors, no `dark:` or `light:` variants for colors.
- No new variant, size or prop unless the user asks for it.
- When a component changes, update its demos and its docs page in the same change (`component-docs` skill).
