---
{
  "title": "CSS, fonts, and images",
  "excerpt": "Tailwind, CSS Modules, next/font, next/image, and scripts that should not block the page.",
  "order": 5
}
---

Read [CSS](https://nextjs.org/docs/app/getting-started/css), [fonts](https://nextjs.org/docs/app/getting-started/fonts), and [images](https://nextjs.org/docs/app/getting-started/images).

## What to study

- Global CSS, CSS Modules, and Tailwind. Pick one primary approach for the app
- Sass and CSS-in-JS only when you already depend on them. CSS-in-JS has extra constraints with Server Components
- `next/font` so a font does not shift the layout and is self-hosted
- `next/image`: size, `priority` for the one image above the fold, and remote patterns in config
- `next/script` and `@next/third-parties` for analytics and other third-party code
- Tailwind v3 is a separate guide when you need older browser targets. New apps should follow the current CSS guide
- A flash of the wrong theme: correct the server HTML before paint, do not wait for an effect

## Lab

Style the blog with Tailwind or CSS Modules. Load one font with `next/font`. Replace the post hero `<img>` with `next/image`. Add a third-party script with `next/script` and confirm it does not block the first paint.

## Before you move on

The page has one font strategy, images go through `next/image`, and global CSS is not a dumping ground for one component.

References: [`next/font`](https://nextjs.org/docs/app/api-reference/components/font), [`next/image`](https://nextjs.org/docs/app/api-reference/components/image), [`next/script`](https://nextjs.org/docs/app/api-reference/components/script).
