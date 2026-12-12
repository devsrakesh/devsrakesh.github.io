---
{
  "title": "Caching and revalidating",
  "excerpt": "Cache Components, use cache, cacheLife, and how a mutation refreshes a page.",
  "order": 7
}
---

Read [Caching](https://nextjs.org/docs/app/getting-started/caching) and [Revalidating](https://nextjs.org/docs/app/getting-started/revalidating). If an older app has no Cache Components flag, also read [the previous model](https://nextjs.org/docs/app/guides/caching-without-cache-components). Do not mix the two models in one app.

## What to study

- `cacheComponents: true` in `next.config.ts`. New `create-next-app` projects already enable Cache Components and Partial Prefetching
- `use cache` on an async function, or on a component, page, or layout
- `cacheLife` profiles such as `'hours'`. Without one, the default profile applies
- Arguments and closed-over values become part of the cache key
- Fresh data: do not add `use cache`. Wrap that component in `<Suspense>` so it runs at request time while the shell stays prerendered
- Time-based lifetime versus on-demand revalidation after a write
- `revalidatePath`, `revalidateTag`, and `updateTag`. `refresh()` from `next/cache` updates the client router and does not revalidate tagged data
- Incremental Static Regeneration with Cache Components: prerender some dynamic routes, serve a shell for the rest
- Draft Mode when an editor must bypass the cache and see unpublished content

## Lab

Cache `getPosts()` with `use cache` and `cacheLife('hours')`. Leave the latest-comment block uncached inside Suspense. After you can create a post, call `revalidatePath` and confirm the list updates. Read the build output and name which part was prerendered.

## Before you move on

You can say which function is cached, what its key is, and what a write does to that entry.

Official references: [`use cache`](https://nextjs.org/docs/app/api-reference/directives/use-cache), [`cacheLife`](https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheLife), [migrating to Cache Components](https://nextjs.org/docs/app/guides/migrating-to-cache-components).
