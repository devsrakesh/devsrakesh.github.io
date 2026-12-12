---
{
  "title": "Controllers",
  "excerpt": "Routes, request data, status codes, and the order a request walks through Nest.",
  "order": 2
}
---

Read [Controllers](https://docs.nestjs.com/controllers) and the [request lifecycle](https://docs.nestjs.com/faq/request-lifecycle).

## What to study

- A controller class owns a path prefix. Methods own the verbs: `@Get`, `@Post`, `@Put`, `@Patch`, `@Delete`
- `@Param`, `@Query`, `@Body`, and `@Headers` pull one piece of the request out
- Status codes, response headers, and redirects. Prefer returning a value and letting Nest send it. `@Res()` opts you out of that and you send the response yourself
- Route parameters, wildcards, and a global prefix with `setGlobalPrefix()`
- Async handlers. Nest waits for the promise
- The lifecycle, in short: middleware, guards, interceptors (before), pipes, the handler, interceptors (after), and exception filters if something throws. Later chapters build each of those

## Lab

Add a `TodosController` with list, read one, create, and delete. Keep the todos in an array on the class for now. Return 201 on create. Call each route with curl or an HTTP file.

## Before you move on

You can add a URL by adding a method, and you know which decorator reads the body.

Official page: [global prefix](https://docs.nestjs.com/faq/global-prefix).
