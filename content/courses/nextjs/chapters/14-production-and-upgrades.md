---
{
  "title": "Production, self-hosting, and upgrades",
  "excerpt": "Read the build, deploy or self-host, and move an older app onto the current model.",
  "order": 14
}
---

Read [Deploying](https://nextjs.org/docs/app/getting-started/deploying), [self-hosting](https://nextjs.org/docs/app/guides/self-hosting), [the production checklist](https://nextjs.org/docs/app/guides/production-checklist), and [upgrading to version 16](https://nextjs.org/docs/app/guides/upgrading/version-16).

## What to study

- `next build` and how to read the route table: static, dynamic, and partial
- Environment variables on the host, not in Git. Rebuild when a server variable changes if the platform inlines it at build time
- Vercel is the default host in the docs. Self-hosting is a Node server, a Docker image, or a static export
- A static export cannot use Server Functions, Proxy, or request-time rendering. Know that before you choose it
- Adapters when a platform needs to hook the build. Most apps never write one
- OpenTelemetry and `instrumentation.ts` when you want traces at startup
- `after` for work that can finish after the response. A durable job system when the work must survive a crash
- Upgrading: codemods, then the version guides. Version 16 renames Middleware to Proxy and expects Cache Components on new apps
- Moving from the Pages Router, Create React App, or Vite is a separate migration. Do it only when you have the App Router chapters above
- The [production checklist](https://nextjs.org/docs/app/guides/production-checklist): images, fonts, caching, errors, and a measured bundle

## Lab

Run `next build` and write down which routes are prerendered. Deploy once to a host, or run `next start` behind the Node server the self-hosting guide describes. Ship one environment variable that the server can read and the client cannot. If you have an older app, run the version 16 upgrade guide on a branch and fix Proxy and Cache Components before you merge.

## Before you move on

You can explain the build output, name the host, and point at the official page for any feature this course did not go deep on.

The full index of the docs is [nextjs.org/docs](https://nextjs.org/docs). The React side of the same model is [react.dev](https://react.dev/).
