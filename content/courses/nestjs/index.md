---
{
  "title": "NestJS Learning Notes",
  "subtitle": "The current NestJS path, from the CLI and modules through data, auth, and production.",
  "description": "Study Nest in the same order as the official docs. Each chapter names the pages to read, the ideas to practise, and a lab. The source of truth is docs.nestjs.com.",
  "level": "Foundational to production",
  "duration": "Self-paced",
  "tags": [
    "NestJS",
    "TypeScript",
    "Node.js",
    "API"
  ]
}
---

## How to use these notes

These notes follow the official [NestJS documentation](https://docs.nestjs.com). Read the linked page, then do the lab in one API you keep for the whole course.

Use the latest Node.js LTS. Nest itself needs Node.js 20.19 or later. The CLI generators need a newer line: 22.22.3 or later, 24.15 or later, or 26. New projects default to ESM and Vitest. CommonJS projects use Jest.

The current docs are for NestJS 12. Sign-in is `@nestjs/authentication`. Passport is still documented, as a recipe. Validation is either `class-validator` or a Standard Schema such as Zod. Express is still the default HTTP adapter. From 12.3 the docs recommend the Node adapter for new apps, and it becomes the default in 13.
