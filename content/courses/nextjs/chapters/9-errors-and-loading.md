---
{
  "title": "Errors, not-found, and loading",
  "excerpt": "Expected errors, uncaught exceptions, and the UI for a route that does not exist.",
  "order": 9
}
---

Read [Error Handling](https://nextjs.org/docs/app/getting-started/error-handling).

## What to study

- `loading.tsx` is the Suspense fallback for a segment
- `error.tsx` is an error boundary. It must be a Client Component. It catches errors in the segment under it, not in the layout beside it
- `global-error.tsx` replaces the root layout when the root itself throws. It must include `<html>` and `<body>`
- Expected failures: return a result, or call `notFound()`, instead of throwing for a missing post
- `not-found.tsx` for that segment
- `forbidden` and `unauthorized` when `authInterrupts` is enabled. They are for auth results, not for every exception
- Recovering the UI: a reset action on the error boundary
- Connectivity: a Server Action interrupted mid-flight can stay pending and finish when the network returns, when that behavior is enabled

## Lab

Throw inside a post page and confirm only that segment shows `error.tsx`, while the root header stays. Call `notFound()` for an unknown slug. Then throw inside the root layout and see `global-error.tsx`.

## Before you move on

You know which file handles a missing row, which handles a crash, and which handles a slow segment.

Official reference: [`notFound`](https://nextjs.org/docs/app/api-reference/functions/not-found), [`forbidden`](https://nextjs.org/docs/app/api-reference/functions/forbidden).
