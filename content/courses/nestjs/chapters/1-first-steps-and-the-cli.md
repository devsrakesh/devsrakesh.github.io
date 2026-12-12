---
{
  "title": "First steps and the CLI",
  "excerpt": "Create a Nest app, learn the generated files, and choose the HTTP adapter.",
  "order": 1
}
---

Read [First steps](https://docs.nestjs.com/first-steps) and the [CLI overview](https://docs.nestjs.com/cli/overview).

## What to study

- Nest is a TypeScript framework for Node.js HTTP APIs, GraphQL, WebSockets, and microservices. The same modules can run in more than one of those
- `nest new`: ESM is the default and uses Vitest. CommonJS uses Jest. Pass `--type esm` or `--type cjs` to skip the prompt
- Generated files: `main.ts` bootstraps with `NestFactory`, `app.module.ts` is the root module, plus a controller, a service, and a test
- Strict TypeScript is on. ESM imports use a `.js` suffix in the file path even though the source is `.ts`
- Three HTTP adapters: Express (the default), Fastify, and `@nestjs/platform-node` on `node:http`. From 12.3 the docs recommend the Node adapter for new apps. It becomes the default in 13
- `npm run start` and `npm run start:dev`. SWC speeds the dev build: `npm run start -- -b swc`
- oxlint and Prettier ship with the project
- `nest new` can add NestJS Observe and the official agent skills. Observe sends nothing until you run `npx @nestjs/observe link`. `--minimal` scaffolds one file
- Do not boot the app with `tsx`. It does not emit decorator metadata, so injection by type arrives as `undefined`

## Lab

Create an app with the CLI. Open `/` and read `Hello World!`. Draw `main.ts`, the module, the controller, and the service, and say which file listens on the port. Start it again with `start:dev` and change the string.

## Before you move on

You can create a project, name the four generated files, and say which HTTP adapter it is running.

Official pages: [CLI usage](https://docs.nestjs.com/cli/usages), [scripts](https://docs.nestjs.com/cli/scripts), [SWC](https://docs.nestjs.com/recipes/swc).
