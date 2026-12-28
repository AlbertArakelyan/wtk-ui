# WTK UI

The website of WTK UI, a GTK-inspired UI kit you copy into your project instead of installing.
Built with Astro, Starlight, React and Tailwind CSS 4.

![A settings window built with WTK UI: a header bar, a sidebar, switches, a slider, a text field and a button](resources/screenshot.png)

## Commands

| Command | Action |
| --- | --- |
| `yarn dev` | Start the dev server at `localhost:4321` |
| `yarn typecheck` | Check types |
| `yarn build` | Build the site to `dist/` |
| `yarn preview` | Preview the build |

## Where things are

- `kit/react/`: the kit itself, laid out like a user's project. **This is the only copy of the components.** The code blocks, the live demos, the zip and the colors page all read these files.
- `src/demos/`: one small example per file, shown on the component pages as a preview and as code.
- `src/content/docs/docs/`: the guide and the component pages.
- `src/content/docs/blog/`: blog posts.
- `src/pages/`: landing page, colors, about and the zip download.
- `src/lib/kit.ts`: reads `kit/`, and works out which files a component needs from its imports.
- `src/styles/`: `docs.css` for the Starlight pages, `site.css` for the rest.

## Add a component

1. Add its file to `kit/react/src/components/UI/`.
2. Add a demo to `src/demos/`.
3. Add a page to `src/content/docs/docs/components/`. Copy an existing one as a start.

The sidebar, the component lists and the zip pick it up on their own.

## Add a framework

1. Add a folder like `kit/vue/` with the same layout as `kit/react/`.
2. Add it to `frameworks` in `src/lib/kit.ts`.

Component pages then get a second code tab, and `/downloads/wtk-ui-vue.zip` is created. File types other than `.ts`, `.tsx` and `.css` also need to be added to the pattern at the top of `kit.ts`.

## License

MIT. See [LICENSE](LICENSE).
