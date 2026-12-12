---
{
  "title": "Providers and modules",
  "excerpt": "Services, constructor injection, and how a module shares its providers.",
  "order": 3
}
---

Read [Providers](https://docs.nestjs.com/providers) and [Modules](https://docs.nestjs.com/modules).

## What to study

- A provider is a class Nest can construct and inject. `@Injectable()` marks it
- Constructor injection: list the dependency as a constructor parameter and Nest passes the instance. You do not call `new` yourself
- `@Module()` declares `imports`, `controllers`, `providers`, and `exports`
- A provider is private to its module until that module exports it and another module imports the exporter
- One module per feature folder. The root module imports the feature modules
- `nest generate` registers the new class in the module. A one-file app can pass `{ controllers, providers }` to `NestFactory.create` instead of a module class, until you need middleware or the generator
- Shared modules and global modules. Global is for something almost every feature needs, not for convenience

## Lab

Move the todo array into a `TodosService`. The controller only calls the service. Put both in `TodosModule` and import that module from `AppModule`. Generate a second empty module and confirm it cannot see `TodosService` until you export it.

## Before you move on

You can point at a provider and say which modules are allowed to inject it.

Official page: [CRUD generator](https://docs.nestjs.com/recipes/crud-generator).
