---
name: add-framework
description: How to add another framework (Vue, Svelte, Solid and so on) to the WTK UI kit, or port single components to it. Covers the folder, the code that reads the kit, the code tabs, the zip, the setup guide and the texts that mention frameworks.
---

# Add a framework

React comes first: a component is designed there, then ported. The demos stay in React for every framework. Only the code tabs, the zip and the setup guide are per framework.

Before starting, agree with the user on the framework, its version and its icon package.

## 1. Create `kit/{framework}/`

Use the same layout as `kit/react/`, because the paths are the paths in the user's project.

- Copy `theme.css`, `main.css` and `tailwind.config.ts` without changes. From then on, a token change goes into every copy.
- Port `cx.ts` and one simple component first, and show it to the user before porting the rest.
- Keep the class lists, props, defaults and accessibility the same as in React. Write everything else the way that framework's users expect: slots instead of `children`, `v-model` or `bind:` instead of `value` with `onValueChange`.
- File names stay the same: `Button.tsx`, `Button.vue`.

## 2. Teach the site to read it

In `src/lib/kit.ts`:

- Add the file type to the pattern at the top if it's new (`.vue`, `.svelte`).
- Add `{ id: 'vue', label: 'Vue' }` to `frameworks`. The id is the folder name.
- Check `importsOf` and `getDependencies` with the new files. They expect imports without a file extension, but Vue and Svelte write `./Button.vue`.
- Check `getPackages`. It leaves out the package that has the same name as the framework's id.

`KitFile.astro` takes the code language from the file extension. `src/lib/tokens.ts` keeps reading the React copy of `theme.css`.

Component pages then show a second tab, and `/downloads/wtk-ui-{framework}.zip` is built. Components that aren't ported yet simply have no tab.

The site must not run the new framework, so its files never get imported, only read as text. If `yarn typecheck` complains about them, exclude the folder in `tsconfig.json`.

## 3. Write the setup guide

The current guide (`src/content/docs/docs/setup.mdx`) is for React. Ask the user whether to add tabs to it or a page per framework. Follow the new guide yourself in an empty project, with the built zip, before calling it done.

## 4. Update the texts

Find them with `grep -rniE "react|framework" src/pages src/content README.md`. The landing page, About, the introduction and the setup guide all say that other frameworks are coming. Add the new package names to the checks in `.claude/hooks/check-content.mjs`, and update "What the site says" in `CLAUDE.md`. Leave old blog posts as they are, and offer a new one.
