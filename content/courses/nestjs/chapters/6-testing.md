---
{
  "title": "Testing",
  "excerpt": "A unit test that swaps a provider, and an end-to-end test that boots the app.",
  "order": 6
}
---

Read [Testing](https://docs.nestjs.com/fundamentals/testing).

## What to study

- Unit tests use `Test.createTestingModule()`. Override a provider with `useValue` so the test does not touch a database
- `compile()`, then `get()` the service or `createNestApplication()` when you need HTTP
- End-to-end tests boot the app and call it with supertest. They live in `test/`
- ESM projects use Vitest. CommonJS projects use Jest. Stay with whichever `nest new` chose
- If you switched the app to the Node adapter, pass that same adapter into the e2e `createNestApplication()` call
- Test the service's rules by calling it. Test the route by sending HTTP. Do not assert on private fields
- The REPL is for poking a running app, not a substitute for the suite

## Lab

Unit-test `TodosService.create` with an empty title rejected, if you already validate, or with the created object returned. Add one e2e test that posts a todo and gets it back from the list. Run the test script the CLI generated.

## Before you move on

A change to the create path fails a test before you click through it.

Official page: [REPL](https://docs.nestjs.com/recipes/repl).
