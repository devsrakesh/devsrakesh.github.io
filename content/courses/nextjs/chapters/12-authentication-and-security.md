---
{
  "title": "Authentication and data security",
  "excerpt": "Sessions, protected UI, and the rule that a secret never reaches a Client Component.",
  "order": 12
}
---

Read [Authentication](https://nextjs.org/docs/app/guides/authentication), [authentication with Cache Components](https://nextjs.org/docs/app/guides/authentication-with-cache-components), and [data security](https://nextjs.org/docs/app/guides/data-security).

## What to study

- Proxy can send someone to a login page. It is not your session system. Check the session where the data is read or written
- Read the session in a Server Component, a Server Function, or a Route Handler
- With Cache Components, keep the shell cacheable and read the session in a dynamic hole so one user's name is not cached for everyone
- Cookies via `cookies()` from `next/headers`. In current Next.js this API is async
- `forbidden` and `unauthorized` when `authInterrupts` is on
- Data security: a Server Component can see secrets. Anything you pass into a Client Component is public
- Do not pass a token, a database row you did not mean to show, or a service-role key across that boundary
- Server Functions are public POST endpoints. Authorize inside each one

## Lab

Add a login that sets a session cookie and a logout action that clears it. Show the user's name in a small dynamic region. Cache the marketing layout. Confirm the cached shell does not contain the other user's name. Call a Server Function while logged out and confirm it rejects the call.

## Before you move on

You can list every value that crosses into a Client Component and say why it is safe.

Official guide: [environment variables](https://nextjs.org/docs/app/guides/environment-variables), for `NEXT_PUBLIC_` versus server-only names.
