---
{
  "title": "Microservices, AI, and MCP",
  "excerpt": "Messages between services, model calls with tools, and an MCP server made of providers.",
  "order": 15
}
---

Read [Microservices](https://docs.nestjs.com/microservices/basics), [AI](https://docs.nestjs.com/ai/overview), and [MCP](https://docs.nestjs.com/mcp/overview).

## What to study

- A microservice in Nest listens on a transporter instead of, or as well as, HTTP. Patterns are request-response. Events are fire-and-forget
- Transporters: [Redis](https://docs.nestjs.com/microservices/redis), [MQTT](https://docs.nestjs.com/microservices/mqtt), [NATS](https://docs.nestjs.com/microservices/nats), [RabbitMQ](https://docs.nestjs.com/microservices/rabbitmq), [Kafka](https://docs.nestjs.com/microservices/kafka), and [gRPC](https://docs.nestjs.com/microservices/grpc)
- Handlers use `@MessagePattern` and `@EventPattern`. Filters throw `RpcException`. A hybrid app serves HTTP and a transporter in one process
- Retries, a dead-letter queue, and idempotent consumers matter more than the choice of broker. The [RabbitMQ tutorial](https://docs.nestjs.com/tutorials/microservices-rabbitmq) is the end-to-end version
- `@nestjs/ai` registers models by name. Calls have timeouts, retries, and a fallback model. Agent tools are methods on your providers. The model may call them. Tests use `FakeModel` and never hit a provider
- A tool that reads data must scope that read to the current user. Streaming the tokens back is an HTTP streaming response
- `@nestjs/mcp` exposes tools, resources, and prompts as methods. Streamable HTTP for remote clients, stdio when a local assistant launches the process

## Lab

Either split one event onto a second Nest process with one transporter, or add one AI tool that lists the current user's todos and a test that uses `FakeModel`. Do not call a live model from the test suite.

## Before you move on

You can say what is a message, what is a tool call, and which of those your todo API actually needs.

Official tutorials: [AI chat backend](https://docs.nestjs.com/tutorials/ai-chat-backend), [MCP server](https://docs.nestjs.com/tutorials/mcp-server).
