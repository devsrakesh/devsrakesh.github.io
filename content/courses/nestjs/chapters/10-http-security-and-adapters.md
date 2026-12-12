---
{
  "title": "HTTP, security, and adapters",
  "excerpt": "Headers, CORS, rate limits, versioning, files, streaming, and which HTTP server you run on.",
  "order": 10
}
---

Read [Security headers](https://docs.nestjs.com/security/helmet), [CORS](https://docs.nestjs.com/security/cors), [CSRF](https://docs.nestjs.com/security/csrf), [Rate limiting](https://docs.nestjs.com/security/rate-limiting), and [HTTP adapters](https://docs.nestjs.com/http/performance).

## What to study

- Helmet sets browser protections. CORS is `enableCors()` with an explicit origin list, not `*` plus credentials
- CSRF matters when the browser sends cookies automatically. Token clients that send `Authorization` are a different threat
- `@nestjs/throttler` limits how often a client can call. Put a tighter limit on sign-in than on reads
- [Encryption and hashing](https://docs.nestjs.com/security/encryption-and-hashing): passwords are hashed, data at rest that must be reversible is encrypted, and those are not the same operation
- [Versioning](https://docs.nestjs.com/http/versioning) by URI, header, or media type when you must ship a breaking change beside the old route
- [Cookies](https://docs.nestjs.com/http/cookies) and [sessions](https://docs.nestjs.com/http/session). [File upload](https://docs.nestjs.com/http/file-upload) with a size limit. [Streaming responses](https://docs.nestjs.com/http/streaming-responses) and [server-sent events](https://docs.nestjs.com/http/server-sent-events) when the client should see output as it is produced
- [Webhooks](https://docs.nestjs.com/http/webhooks): verify the signature on the raw body. Nest parses JSON before your handler unless you opt into the raw body
- Adapters: Express, Fastify, and the Node adapter. From 12.3 the docs recommend `@nestjs/platform-node` for new apps. Middleware written for Express mostly still works there. Pass the adapter in tests too
- [Compression](https://docs.nestjs.com/http/compression) and [MVC](https://docs.nestjs.com/http/mvc) when you render HTML. Most APIs skip the view layer

## Lab

Enable CORS for one origin. Add Helmet. Throttle `POST /auth/sign-in`. Version the todo routes as `v1`. If you upload a file, reject anything over a size you chose.

## Before you move on

You can say which threats cookies invite, and which adapter the process is actually listening with.

Also read: [raw body](https://docs.nestjs.com/faq/raw-body), [keep-alive](https://docs.nestjs.com/faq/keep-alive-connections), [hybrid apps](https://docs.nestjs.com/faq/hybrid-application).
