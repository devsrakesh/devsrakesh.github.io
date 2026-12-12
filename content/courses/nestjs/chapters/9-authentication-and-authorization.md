---
{
  "title": "Authentication and authorization",
  "excerpt": "Who the caller is, and which actions that caller is allowed to take.",
  "order": 9
}
---

Read [Authentication](https://docs.nestjs.com/security/authentication) and [Authorization](https://docs.nestjs.com/security/authorization).

## What to study

- `@nestjs/authentication` is the current first-party package. It registers a global guard, gives you the current user, and includes sessions, password hashing, email verification, password reset, TOTP, magic links, OpenID Connect, access and refresh tokens, API keys, and passkeys
- You still write the user store: how to load a user by id, which routes are public, and the sign-in endpoints. The package does not read your users table
- Sessions for a browser. Short-lived access tokens and rotating refresh tokens for a mobile or SPA client. Do not put a long-lived token in local storage and call it done
- `@nestjs/authorization` expresses permissions as policy classes: methods that answer whether this user may do this. A guard checks the policy. Checking only "is logged in" is not authorization
- Passport remains a documented recipe for strategies you already have. New work follows `@nestjs/authentication`
- Rate-limit the sign-in route. Hash passwords with the tooling the auth package uses, not a fast hash
- The long tutorial: [REST API with JWT authentication](https://docs.nestjs.com/tutorials/rest-api-jwt-authentication). Google sign-in: [Add Google login](https://docs.nestjs.com/tutorials/google-login)

## Lab

Add sign-up and sign-in. Mark one route public and one route that requires a user. Call the private route with no credential and confirm 401. Then add one policy, such as "only the owner deletes this todo", and confirm a second user gets 403.

## Before you move on

You can separate "who is this" from "may they do this", and both checks live on the server.

Official recipe: [Passport](https://docs.nestjs.com/recipes/passport).
