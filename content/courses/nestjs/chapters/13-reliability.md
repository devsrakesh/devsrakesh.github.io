---
{
  "title": "Reliability",
  "excerpt": "Retries, idempotency, an outbox, locks, workflows, and a health check.",
  "order": 13
}
---

Read [Resilience](https://docs.nestjs.com/reliability/resilience), [Idempotency keys](https://docs.nestjs.com/reliability/idempotency), [Transactional outbox](https://docs.nestjs.com/reliability/outbox), [Distributed locks](https://docs.nestjs.com/reliability/locks), [Durable workflows](https://docs.nestjs.com/reliability/workflows), and [Health checks](https://docs.nestjs.com/reliability/terminus).

## What to study

- `@nestjs/resilience` adds retries, timeouts, circuit breakers, bulkheads, and fallbacks as decorators on handlers
- `@nestjs/idempotency` stores the result of a key. A retry of the same `Idempotency-Key` returns that result instead of creating a second todo or charging twice
- `@nestjs/outbox` writes the event in the same database transaction as the data, then relays it. That is how you avoid "the row committed and the message never left"
- `@nestjs/locks` makes a cron, or any critical section, run on one instance. The lease lives in a shared store
- `@nestjs/workflows` is for a process that takes longer than a request and must survive a restart, such as an order moving through payment and shipping. The steps are stored
- `@nestjs/terminus` exposes liveness and readiness. Readiness should fail when the database is unreachable. A load balancer uses that route

## Lab

Add `/health` that checks the database. Put a timeout and one retry on an outbound HTTP call. If you have a create route that must be safe to retry, require an idempotency key and call it twice.

## Before you move on

You can say what a second delivery of the same request will do, and which URL a platform should probe before it sends traffic.

Official tutorials: [payments and webhooks](https://docs.nestjs.com/tutorials/payments-webhooks), [booking](https://docs.nestjs.com/tutorials/booking-system).
