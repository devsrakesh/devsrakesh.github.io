---
{
  "title": "Route Handlers and Proxy",
  "excerpt": "HTTP endpoints in the app directory, and the file that runs before the request finishes.",
  "order": 10
}
---

Read [Route Handlers](https://nextjs.org/docs/app/getting-started/route-handlers) and [Proxy](https://nextjs.org/docs/app/getting-started/proxy).

## What to study

- `route.ts` exports functions named for HTTP methods: `GET`, `POST`, and the rest
- Use the Web `Request` and `Response` APIs
- With Cache Components, `GET` handlers follow the same prerender rules as pages
- A Route Handler is for HTTP that is not a React render: webhooks, file downloads, and a public API
- A mutation from your own UI should be a Server Function, not a Route Handler you call with `fetch` from a button
- Starting with Next.js 16, Middleware is called Proxy. The file is `proxy.ts` next to `app` or inside `src`
- One `proxy.ts` per project. Split helpers into modules and import them
- Proxy can redirect, rewrite, and change headers. It is not a place for slow fetches, and `use cache` does not apply there
- Prefer `redirects` in config when you do not need the request
- Matchers so Proxy does not run on every static file

## Lab

Add `app/api/posts/route.ts` that returns JSON. Add `proxy.ts` that redirects `/old` to `/blog` and sets a header on `/blog`. Confirm `use cache` is not how you cache work inside Proxy.

## Before you move on

You can choose among a Server Component, a Server Function, a Route Handler, and Proxy for a given job.

Official reference: [backend for frontend](https://nextjs.org/docs/app/guides/backend-for-frontend), [redirecting](https://nextjs.org/docs/app/guides/redirecting).
