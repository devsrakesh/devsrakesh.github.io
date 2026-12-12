---
{
  "title": "Installation and project structure",
  "excerpt": "Create an App Router app and learn which files Next.js treats as routes.",
  "order": 1
}
---

Read the official guides first: [Installation](https://nextjs.org/docs/app/getting-started/installation) and [Project structure](https://nextjs.org/docs/app/getting-started/project-structure).

## What to study

- What Next.js adds to React: routing, server rendering, and the build
- `create-next-app`: TypeScript, ESLint, and path aliases
- Top-level folders: `app`, `public`, and the optional `src`
- `next.config.ts` and environment files
- Routing files: `layout`, `page`, `loading`, `error`, `not-found`, `route`, `template`, `default`
- A route is public only when a `page` or `route` file exists
- Colocation: components next to the route, and private folders named `_folder` that are not routes
- The `next` CLI: `dev`, `build`, `start`

## Lab

Create a new app with the recommended defaults. Rename nothing yet. Draw the tree and mark which files become URLs. Run `next dev`, then `next build`, and read the build output once so later chapters have something to compare.

## Before you move on

You can point at a file and say whether it is a URL, a layout, or private code.

Official page: [create-next-app](https://nextjs.org/docs/app/api-reference/cli/create-next-app).
