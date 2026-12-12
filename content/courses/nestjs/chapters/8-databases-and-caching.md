---
{
  "title": "Databases and caching",
  "excerpt": "Pick one database integration, persist the todos, and cache a read.",
  "order": 8
}
---

Read the [data overview](https://docs.nestjs.com/data/overview) and [Caching](https://docs.nestjs.com/data/caching). Then read the page for the library you will use.

## What to study

- Nest does not ship an ORM. First-party integrations: [Drizzle](https://docs.nestjs.com/data/drizzle), [Prisma](https://docs.nestjs.com/data/prisma), [TypeORM](https://docs.nestjs.com/data/typeorm), [Mongoose](https://docs.nestjs.com/data/mongodb), [MikroORM](https://docs.nestjs.com/data/mikroorm), and [Sequelize](https://docs.nestjs.com/data/sequelize)
- The pattern is the same: a dynamic module in `forRoot`, a client you inject, and queries that live in a provider, not in the controller
- Migrations belong to the database tool, not to Nest. Run them as a step before the new version serves traffic
- Transactions: a write that updates two tables should be one unit of work
- `@nestjs/cache-manager` caches a value in memory or in a store such as Redis. Cache a read that is expensive and the same for many requests. Do not cache a response that includes one user's private data unless the key includes that user
- The official CRUD tutorials are the long form: [PostgreSQL and JWT](https://docs.nestjs.com/tutorials/rest-api-jwt-authentication) and [MongoDB](https://docs.nestjs.com/tutorials/mongodb-crud-api)

## Lab

Replace the array with one database. Create and list must survive a restart. Cache the list for a short time, then create a todo and confirm you either bypass the cache or delete that key.

## Before you move on

You can draw the path from the route to the query, and you know which tool owns the migration.

Official page: [Supabase](https://docs.nestjs.com/recipes/supabase), when Postgres, auth, and storage already live there and Nest is the extra backend.
