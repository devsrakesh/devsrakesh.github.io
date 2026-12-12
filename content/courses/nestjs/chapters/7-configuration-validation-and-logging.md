---
{
  "title": "Configuration, validation, and logging",
  "excerpt": "Environment variables, request validation, response shaping, and the built-in logger.",
  "order": 7
}
---

Read [Configuration](https://docs.nestjs.com/application/configuration), [Validation](https://docs.nestjs.com/application/validation), [Serialization](https://docs.nestjs.com/application/serialization), and [Logging](https://docs.nestjs.com/application/logger).

## What to study

- `@nestjs/config` loads `.env` and exposes `ConfigService`. Validate the environment at startup so a missing `DATABASE_URL` fails the boot, not the first request
- Two validation pipes, and you can register both. `ValidationPipe` uses class-validator decorators on a DTO class. `StandardSchemaValidationPipe` uses Zod, Valibot, ArkType, or any Standard Schema, passed as `@Body({ schema })`
- Turn on `whitelist` so extra fields are stripped. `transform: true` when you want the pipe to produce an instance, not a plain object
- Serialization runs before the response is sent. `@Exclude()` and `ClassSerializerInterceptor` keep a password hash off the JSON. Do not rely on "I did not return that field" if the object you return still has it
- The built-in `Logger`. Inject it or `new Logger(MyService.name)`. Replace it with a custom logger in `NestFactory.create` when production needs JSON logs
- Start with the env file loaded: `npm run start:dev -- --env-file .env`

## Lab

Read `PORT` from config. Validate the create-todo body with a Zod schema or a DTO class, and reject an empty title with 400. Add a `secret` field on the stored todo and prove the response does not include it.

## Before you move on

A bad body never reaches the service, and a secret on the entity never reaches the client.

Official page: [internationalization](https://docs.nestjs.com/application/i18n), when validation messages must follow the request language.
