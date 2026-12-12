---
{
  "title": "The request pipeline",
  "excerpt": "Middleware, pipes, guards, interceptors, filters, and your own parameter decorators.",
  "order": 4
}
---

Read [Middleware](https://docs.nestjs.com/middleware), [Pipes](https://docs.nestjs.com/pipes), [Guards](https://docs.nestjs.com/guards), [Interceptors](https://docs.nestjs.com/interceptors), [Exception filters](https://docs.nestjs.com/exception-filters), and [Custom decorators](https://docs.nestjs.com/custom-decorators).

## What to study

- Middleware runs first. It is an Express-style function, bound in the module with `NestModule.configure`. Use it for logging and raw request work, not for "is this user allowed"
- Guards implement `CanActivate` and answer yes or no. They run after middleware and before pipes
- Pipes implement `PipeTransform`. Built-ins include `ParseIntPipe`, `ParseUUIDPipe`, and `ParseBoolPipe`. A pipe can also transform the value
- Interceptors wrap the handler. They can change the result, map errors, or add timing. They see the call both before and after
- Exception filters catch what the handler and the layers around it throw. `HttpException` is the normal way to send a 4xx or 5xx with a body
- Bind any of these on a parameter, a method, a controller, or globally. Closer binding wins when you need an exception
- A custom decorator reads `ExecutionContext` so the same decorator can work for HTTP now and for GraphQL or RPC later

## Lab

Add a middleware that logs method and URL. Reject a request in a guard when a header is missing. Parse an id with `ParseUUIDPipe`. Time one handler with an interceptor. Throw `NotFoundException` for a missing todo and confirm the filter body, not a stack trace, is what the client sees.

## Before you move on

You can list the layers in order and say which one should do auth, which should coerce an id, and which should shape the error.

Official page: [request lifecycle](https://docs.nestjs.com/faq/request-lifecycle).
