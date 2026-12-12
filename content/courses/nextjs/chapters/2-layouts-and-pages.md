---
{
  "title": "Layouts and pages",
  "excerpt": "File-based routes, nested layouts, dynamic segments, and groups that do not change the URL.",
  "order": 2
}
---

Read [Layouts and Pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages).

## What to study

- `page.tsx` creates a route. `layout.tsx` wraps that segment and the ones under it
- The root layout wraps every route and holds `<html>` and `<body>`
- Nested folders become nested URL segments
- Dynamic segments: `[slug]`, catch-all `[...slug]`, optional catch-all `[[...slug]]`
- `params` on the page, and when that value is a promise you await
- Route groups `(marketing)` share a layout without adding a URL segment
- Templates re-render on navigation. Layouts do not, so state in a layout can survive
- Parallel routes with `@slot`, and intercepted routes for a modal over a list
- `not-found.tsx` for a segment that does not exist

## Lab

Build `/`, `/blog`, and `/blog/[slug]`. Put the site header in the root layout and a blog title in `app/blog/layout.tsx`. Add a `(shop)` group with its own layout and confirm the URL has no `shop` segment. Open one post as a normal page before you try a modal.

## Before you move on

You can add a URL by adding a folder and a `page` file, and you know which layout wraps it.

Official reference: [file conventions](https://nextjs.org/docs/app/getting-started/project-structure).
