---
{
  "title": "Fetching data and streaming",
  "excerpt": "Server fetches, Suspense, and a shell that paints before the slow data arrives.",
  "order": 6
}
---

Read [Fetching Data](https://nextjs.org/docs/app/getting-started/fetching-data) and [Streaming](https://nextjs.org/docs/app/guides/streaming).

## What to study

- Fetch in a Server Component. The client does not need a `useEffect` to load the first view
- `fetch` on the server, and a direct database or SDK call when you are not calling HTTP
- `loading.tsx` for a segment, and `<Suspense>` when only part of the page is slow
- Streaming: the shell goes out first, and the slow region fills in
- Waterfalls: start independent work together instead of awaiting in sequence when the calls do not depend on each other
- Request-time data versus data that can be cached. The next chapter decides which is which
- Client-side libraries (SWR or TanStack Query) only for data that must update in the browser after the server render. Seed them with server data when you can

## Lab

Build a post page whose header is instant and whose comments sit inside `<Suspense>` with a fallback. Delay the comments on purpose and watch the header paint first. Then remove the suspense boundary and see the whole page wait.

## Before you move on

You can point at the part of the page that is allowed to stream, and the part that blocks the response.

Official guide: [client-side data fetching](https://nextjs.org/docs/app/guides/client-side-data-fetching).
