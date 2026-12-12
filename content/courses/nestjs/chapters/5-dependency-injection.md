---
{
  "title": "Dependency injection",
  "excerpt": "Custom providers, dynamic modules, scopes, and hooks that run as the app starts and stops.",
  "order": 5
}
---

Read [Custom providers](https://docs.nestjs.com/fundamentals/custom-providers), [Dynamic modules](https://docs.nestjs.com/fundamentals/dynamic-modules), [Injection scopes](https://docs.nestjs.com/fundamentals/injection-scopes), and [Lifecycle events](https://docs.nestjs.com/fundamentals/lifecycle-events).

## What to study

- The default provider is a class. A custom provider uses a token: `useClass`, `useValue`, `useFactory`, or `useExisting`
- `@Inject()` when the token is not the class type
- Async providers delay startup until a factory promise settles. Use that for a connection you must have before the first request
- A dynamic module is a module whose `forRoot` or `forRootAsync` returns the providers. That is how config and database packages are shaped
- Almost everything is a singleton for the life of the process. `REQUEST` scope creates a provider per request and is more expensive. Transient creates one per injection
- Circular dependencies: `forwardRef`, and the better fix of moving the shared work into a third provider
- `ModuleRef` looks a provider up by token. Lazy-loaded modules load a graph you do not need at boot
- `ExecutionContext` is how a guard stays honest across HTTP, RPC, and WebSockets
- Lifecycle hooks: `OnModuleInit`, `OnApplicationBootstrap`, `OnModuleDestroy`, and the shutdown hooks you enable so the process can close connections
- `DiscoveryService` finds providers by metadata when you are building a framework feature, not a normal CRUD module

## Lab

Register the todo store behind a token with `useClass`. Add `OnModuleInit` that logs how many todos exist. Enable shutdown hooks and log when the module is destroyed. Then introduce a circular import on purpose and read the error before you break the cycle.

## Before you move on

You can explain why a database client is a singleton, and when a request-scoped provider is actually required.

Also read: [async providers](https://docs.nestjs.com/fundamentals/async-providers), [circular dependency](https://docs.nestjs.com/fundamentals/circular-dependency), [module reference](https://docs.nestjs.com/fundamentals/module-ref).
