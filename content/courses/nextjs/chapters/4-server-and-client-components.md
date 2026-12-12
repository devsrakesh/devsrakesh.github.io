---
{
  "title": "Server and Client Components",
  "excerpt": "Where a component runs, the use client boundary, and how to keep the client leaf small.",
  "order": 4
}
---

Read [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) and [the server and client boundary](https://nextjs.org/docs/app/guides/server-and-client-boundary).

## What to study

- Server Components are the default in the App Router. They can read data, files, and secrets that must not ship to the browser
- `'use client'` marks a Client Component and everything it imports, unless that import is a Server Component passed in as a child or prop
- You cannot import a Server Component into a Client Component. Pass it as `children` instead
- Browser-only APIs, state, and effects belong in Client Components
- Serialization: props that cross the boundary must be data the client can receive
- Composition: fetch on the server, pass the result into a small client leaf
- The App Router uses React's current framework channel, including the stable React 19 changes. The Pages Router uses the React version in `package.json`

## Lab

Build a page that loads a list on the server and a like button on the client. Put `'use client'` only on the button file. Try to import the server list into the button and read the error. Then pass the list as children and confirm it works.

## Before you move on

You can draw the boundary in a component tree and say which files ship to the browser.

Official guide: [data security](https://nextjs.org/docs/app/guides/data-security), for what must never cross that boundary.
