---
name: design-system
description: How the WTK UI website is styled. Covers the two stylesheets, the theme tokens, which kit components to build from, dark and light mode, and how Starlight fits in. Use before building or restyling a page, a layout or anything in src/components or src/styles, and before changing a design token.
---

# How the site is styled

The site uses its own kit. The look is GTK: flat solid surfaces, subtle fills, one blue accent.

## Two stylesheets

| File | Used by | Contents |
| --- | --- | --- |
| `src/styles/site.css` | `src/layouts/Layout.astro`: landing, Colors, About | Tailwind with Preflight, plus the kit's `theme.css` |
| `src/styles/docs.css` | Starlight: docs and blog | Tailwind without Preflight, Starlight's Tailwind support, `theme.css`, Starlight's palette, and fixes for the previews |

- Both import `kit/react/src/assets/theme.css`. Never copy a token into another file.
- The kit's `main.css` is for the user's project. The site doesn't load it.
- In `docs.css`, the order of the cascade layers matters. Starlight's styles sit below Tailwind's utilities.
- Starlight keeps its own design. Match its palette through the `--color-gray-*` and `--color-accent-*` values, and don't rebuild its components without a request.

## Tokens

They all live in `theme.css`, and the Colors page reads them from there.

- Surfaces: `bg-window`, `bg-view`, `bg-header`, `bg-sidebar`, `bg-card`, `bg-popover`, `bg-dialog`.
- Text: `text-fg`, `text-fg-dim`. Colored text: `text-accent-fg`, `text-danger-fg` and so on.
- Fills: `bg-fg/5` to `bg-fg/30`, `bg-accent`, `bg-danger`.
- Lines: `border-separator`, `ring-separator`, `ring-border`.
- Sizes: `text-caption` (12px), `text-compact`, `text-body` (14px), `text-heading`, `text-title-4` to `text-title-1`. Also `text-base` on pages that are read, and `text-4xl` with `text-5xl` for the landing page's main heading.
- Corners: `rounded-button`, `rounded-card`, `rounded-full`.

**Changing a token changes the product.** Do it only when the user asks. A color needs a dark value in `@theme` and a light one in `:root[data-theme='light']`. Keep the group comments (`/* Surfaces */`): `src/lib/tokens.ts` turns them into the headings of the Colors page.

## Build from the kit

- Use kit components (`@/components/UI/Button`) instead of styling buttons, inputs or cards by hand, and don't restyle them through `className`.
- In `.astro` files they render as plain HTML. Add `client:load` or `client:visible` only when they need to react to something.
- A link that looks like a button is `src/components/site/ButtonLink.astro`, because the kit's `Button` is always a `button` element.
- Messages: `showToast` from `@/lib/toast`, with one `Toaster` on the page.

## Dark and light mode

- Dark is the default. Light mode is `data-theme="light"` on `<html>`. Tokens switch on their own, so never use `dark:` or `light:`.
- The choice is saved under Starlight's key, `starlight-theme`, so it carries over between the docs and the other pages. An empty value means "follow the system".
- `Layout.astro` sets the theme in an inline script before the page is drawn. Keep it inline, or the page flashes.

## Logo

`src/assets/logo.svg` is the source, used in the docs header. `public/favicon.svg` is a copy of it, also used in the site header, and `public/favicon.ico` is made from it (16, 32 and 48px). Change all three together. `src/assets/logo-mono.svg` is the one-color version.
