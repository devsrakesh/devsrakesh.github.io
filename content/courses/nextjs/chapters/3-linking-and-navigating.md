---
{
  "title": "Linking and navigating",
  "excerpt": "Client navigation, prefetch, and what Next.js prerenders before the click.",
  "order": 3
}
---

Read [Linking and Navigating](https://nextjs.org/docs/app/getting-started/linking-and-navigating) and the [prefetching guide](https://nextjs.org/docs/app/guides/prefetching).

## What to study

- `next/link` for in-app navigation. A plain `<a>` is for leaving the app
- Prefetch: Next.js fetches the next route before the click
- Partial Prefetching, which current `create-next-app` defaults turn on with Cache Components
- `useRouter` from `next/navigation` for a navigation that is not a link
- `redirect` and the `redirects` config for a known destination. Reach for Proxy only when the decision needs the request
- Scroll, back, and forward. Layout state can stay. Page state usually does not
- How React `Activity` can preserve UI across navigations, and when you still want a reset
- Dynamic routes and slow networks: a loading state must exist or the click feels stuck

## Lab

Link the home page to three blog posts. Watch the network tab while hovering a link. Disable JavaScript and confirm the link still works. Add one programmatic navigation after a button click.

## Before you move on

You can explain what was already fetched before the user clicked, and which UI was allowed to stay mounted.

Official component reference: [`next/link`](https://nextjs.org/docs/app/api-reference/components/link).
