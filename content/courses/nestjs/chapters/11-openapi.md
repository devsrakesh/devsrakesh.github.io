---
{
  "title": "OpenAPI",
  "excerpt": "A generated description of the API, and a UI you can try the routes in.",
  "order": 11
}
---

Read the [OpenAPI introduction](https://docs.nestjs.com/openapi/introduction), [Types and parameters](https://docs.nestjs.com/openapi/types-and-parameters), and [Operations](https://docs.nestjs.com/openapi/operations).

## What to study

- `@nestjs/swagger` builds an OpenAPI document from your controllers. `SwaggerModule` serves the UI
- The document picks up `@Body()`, `@Query()`, and `@Param()`. The CLI plugin fills in property types that TypeScript reflection cannot see
- `@ApiTags`, `@ApiOperation`, and `@ApiResponse` describe what a route does. `@ApiSecurity` names the bearer or cookie scheme you already implemented
- Mapped types (`PartialType`, `OmitType`, `PickType`) keep a create DTO and an update DTO from drifting apart. There is a Swagger variant of those helpers when the document must see the decorators
- A Zod app still needs the schema reflected into the document. Follow the current OpenAPI page for Standard Schema rather than inventing a second description by hand
- The document is a contract. A field you hide in serialization should not be required in the public schema

## Lab

Serve the Swagger UI. Every todo route appears, with the create body and the 400 case. Call create from the UI while signed in, or document the security scheme so the UI sends the token.

## Before you move on

A new teammate can try the API from the document without reading the controller source.

Also read: [security](https://docs.nestjs.com/openapi/security), [CLI plugin](https://docs.nestjs.com/openapi/cli-plugin).
