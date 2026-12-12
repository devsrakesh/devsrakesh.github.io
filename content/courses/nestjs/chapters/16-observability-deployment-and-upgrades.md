---
{
  "title": "Observability, deployment, and upgrades",
  "excerpt": "See the running API, ship it, and move an older app onto the current major version.",
  "order": 16
}
---

Read [Observability](https://docs.nestjs.com/observability/overview), [Deployment](https://docs.nestjs.com/deployment), [Standalone applications](https://docs.nestjs.com/standalone-applications), and the [migration guide](https://docs.nestjs.com/migration-guide).

## What to study

- NestJS Observe is the official APM. The SDK is `@nestjs/observe`, attached from `NestFactory.create()`. It records requests, jobs, errors, traces, and logs in Nest's own terms: controllers, providers, queue consumers
- It sends nothing until the project is linked. OpenTelemetry is the vendor-neutral path when you already have a collector. [Choosing an APM](https://docs.nestjs.com/observability/choosing-an-apm) compares Observe, OpenTelemetry, Sentry, Datadog, New Relic, and Elastic
- Production build: `nest build`, then run `node` on the compiled `dist`. Set `NODE_ENV=production`. Do not run the TypeScript compiler in the container as the way you start the server
- Shutdown hooks so the platform can drain connections. Keep-alive and the health check have to agree, or a deploy will cut requests that were still open
- [Mau](https://mau.nestjs.com) deploys to AWS with one command. Any other host is still "a Node process plus your environment". Serverless is a separate FAQ, not the default shape
- A standalone application context boots the DI container without HTTP, for a script or a worker. `nest-commander` is the CLI variant
- [Devtools](https://docs.nestjs.com/devtools/overview) draws the module graph
- The current migration guide is [Nest 11 to 12](https://docs.nestjs.com/migration-guide). Read [version compatibility](https://docs.nestjs.com/faq/versions) before you bump Node or RxJS
- Workspaces and libraries when one repo holds more than one app. Static files and a Next.js frontend are recipes, not the core path

## Lab

Run the production build locally. Hit `/health`. Turn on shutdown hooks and watch the process close the database client when you stop it. If the app is still on Nest 11, walk the migration guide on a branch.

## Before you move on

You can explain the build output, where logs and traces go, and which official page covers a feature this course did not go deep on.

The full index is [docs.nestjs.com](https://docs.nestjs.com). [Batteries included](https://docs.nestjs.com/faq/batteries-included) is the map of first-party packages. [Common errors](https://docs.nestjs.com/faq/common-errors) is the page to open when a provider is unexpectedly `undefined`.
