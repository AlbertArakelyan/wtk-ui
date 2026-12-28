# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Git

- **Never commit on your own.** Only run `git commit` or push when the user explicitly asks for it.
- **Check the current branch right before committing** (`git rev-parse --abbrev-ref HEAD`). The user may have switched it during the session.
- **Never create a branch on your own.** Commit onto whatever branch is checked out.
- **Commit message format:** `type(scope): message`, with types like `feat`, `fix`, `style`, `doc`, `ci` and `chore`. On `main` the scope is empty: `chore(): set the site domain`. On an issue branch like `3-add-vue`, it is the issue number: `feat(3): add the Vue button`.

## What this is

The website of **WTK UI**, a GTK-inspired UI kit that people copy into their projects instead of installing. WTK is short for Web Toolkit. It works like a mix of shadcn/ui and the Catppuccin site: people read a guide, paste files and own the code. It is served at `https://wtk.albertarakelyan.com`.

This repo holds both the website and the kit. There is no npm package, and there are no plans for one.

## Commands

```bash
yarn dev         # dev server on http://localhost:4321
yarn typecheck   # astro check
yarn build       # static build in dist/, also renders every demo on the server
yarn preview     # serve the build
```

There are no tests. **Run `yarn typecheck` and `yarn build` before calling a change done.** The build catches things the type check can't, like a component that breaks on a server or a page that names a missing demo.

Package manager is **yarn** v1 (`yarn.lock`).

## Architecture

Astro 7 with Starlight for the docs, `starlight-blog` for the blog, React 19 for the kit and Tailwind CSS 4.

- **`kit/react/`**: the kit, laid out like a user's project. **This is the only copy of the components.** The previews, code blocks, zip and Colors page all read these files. Never paste kit code into a page.
- **`src/lib/kit.ts`**: reads `kit/` as text, finds a component's file, and works out from its imports which other files and packages it needs. `frameworks` lists the available frameworks.
- **`src/lib/tokens.ts`**: reads the color tokens out of `theme.css` for the Colors page.
- **`src/demos/`**: one small React example per file, shown as a live preview and as code.
- **`src/content/docs/docs/`**: the guide and one page per component. The folder is doubled on purpose, so the URLs start with `/docs/`.
- **`src/content/docs/blog/`**: blog posts.
- **`src/components/docs/`**: `Example` (preview and code tabs), `ComponentCode` (the file and everything it needs), `KitFile` (one file as a code block).
- **`src/components/site/`**: parts of the custom pages. **`src/components/ComponentGrid.astro`** lists all components and is used on the landing page and in the docs.
- **`src/pages/`**: landing page, Colors, About and the zip (`downloads/wtk-ui-[framework].zip.ts`).
- **`src/layouts/Layout.astro`**: layout of the custom pages. Docs and blog use Starlight's own.
- **`src/styles/`**: `site.css` for the custom pages, `docs.css` for Starlight. See the `design-system` skill.

The `@/` alias points to `kit/react/src/`, not to `src/`. Site code imports its own files by relative path.

## The kit and VocabWisp

The components started in `../VocabWisp`, a Tauri desktop app. Now **changes happen here first**, and VocabWisp copies what it wants.

- Don't edit files in `../VocabWisp` from this project unless the user asks. Say what would need to change there.
- The kit's `main.css` differs on purpose: VocabWisp also turns off page scrolling and text selection, which a desktop app wants and a website doesn't.

## What the site says

Keep these the same everywhere: landing page, About, docs, blog and README.

- People copy the files and own them. Nothing is installed, and updates don't arrive on their own.
- **WTK UI is not a React kit.** React is only the first version, and other frameworks are coming soon. Don't call it a "React UI kit" or "React components" in general texts. Name React only where it's about the current version, like in the setup guide.
- It is inspired by GTK, but not affiliated with GTK or GNOME.
- It is free under the MIT license. The zip leaves out the `LICENSE` file, because extracting it could overwrite the user's own.
- No made-up numbers, users or quotes. No dates for things that aren't finished.

## Writing

This applies to everything people read: pages, docs, posts, demos, the README and comments in the kit. No AI slop. It must read like a person wrote it.

- Simple, everyday words and short sentences. Say what a thing does and what the reader has to do.
- No buzzwords or filler: "seamless", "elevate", "robust", "leverage", "effortless", "crafted", "beautiful, modern", "whether you're X or Y", "it's not just X, it's Y". No hype.
- **No em dashes or en dashes, and no hyphens used as pauses.** Use a period, comma, colon or parentheses. Hyphens only inside words.
- Normal punctuation: no arrows or symbols in sentences, no emoji, no excitement marks. Headings in sentence case.

## Design

- **The kit's own look**: flat solid surfaces, subtle fills, one blue accent. No gradients, glow, blur, glass or decorative animation.
- **Tokens only**: colors, text sizes and corners come from `kit/react/src/assets/theme.css`. No hex values, no Tailwind palette colors, no `dark:` or `light:` variants. The one exception is Starlight's palette in `src/styles/docs.css`.
- **Build from kit components** and don't restyle them.
- Everything must look right in dark and light mode and at phone width.
- No template filler: no logo walls, testimonials, stat counters or rows of generic feature cards.

## Good to know

- **Demos must be imported by the page that shows them.** Astro can't make a component interactive if a shared component picks it by name. That's why `Example` gets both the name and the demo itself.
- **Starlight pages have no Tailwind Preflight.** The parts the kit needs are in `.kit-preview` in `docs.css`.
- **The saved theme is shared** with Starlight through the `starlight-theme` key in `localStorage`. First-time visitors get dark.
- **`dist/`, `.astro/` and `node_modules/` are generated.** Don't edit them.

## Documentation lookup

Astro 7, Starlight and Tailwind CSS 4 differ from older versions. Check the docs before using an API you haven't checked in this session: the `astro-docs` MCP server for Astro, the installed code in `node_modules`, or the `astro-docs-researcher` agent. Don't rely on memory.

## Claude Code setup (`.claude/`)

- **Skills**:
  - `kit-component`: conventions for the components in `kit/`
  - `component-docs`: component pages and their demos
  - `design-system`: how the site is styled, tokens, dark and light mode, the logo
  - `blog-post`: writing a post
  - `add-framework`: adding Vue, Svelte and others
- **Agents**:
  - `anti-ai-slop-reviewer`: finds and fixes slop in texts and design. **Run it after every change to texts, pages, demos, components or styles**, check its fixes, and tell the user what it changed.
  - `kit-reviewer`: read-only. Run it after changing a component, demo or component page.
  - `astro-docs-researcher`: checked API facts for the installed versions.
- **Rules**: `kit.md` and `content.md` load on their own when you work on those files.
- **Hooks** (`.claude/hooks/`):
  - Before: block npm, pnpm and bun installs, and edits to generated files, other lockfiles and index files in the kit.
  - After an edit: `check-content.mjs` reports dashes, buzzwords, gradients, glow, raw colors, `dark:` variants and foreign imports in the kit. It also runs by hand: `node .claude/hooks/check-content.mjs <files>`.
  - On stop: run the type check if code changed, report kit components without a page, and ask for the `anti-ai-slop-reviewer` if files changed since its last review (marked in `.claude/.state/`, not in git).
- **MCP**: `.mcp.json` is not in git, because it can hold API keys. Copy `.mcp.example.json` to `.mcp.json` to set it up. It has `astro-docs`, the official Astro docs server, which needs no key. When you add a server, add it to the example too, with a placeholder instead of the key.
