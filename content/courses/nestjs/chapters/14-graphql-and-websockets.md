---
{
  "title": "GraphQL and WebSockets",
  "excerpt": "A second way to expose the same providers: queries and mutations, or a gateway.",
  "order": 14
}
---

Read the [GraphQL quick start](https://docs.nestjs.com/graphql/quick-start), [Resolvers](https://docs.nestjs.com/graphql/resolvers), [Mutations](https://docs.nestjs.com/graphql/mutations), and [Gateways](https://docs.nestjs.com/websockets/gateways).

## What to study

- A resolver is a provider. Queries read, mutations write, subscriptions push. The same service you used from a controller can sit behind a resolver
- Code-first is the usual Nest style: TypeScript classes generate the schema. Schema-first starts from an SDL file
- Field resolvers, DataLoader-style batching, and complexity limits so one query cannot fan out forever
- Guards, pipes, and filters exist for GraphQL too. Authorization still happens on the server, per field when the field is sensitive
- [Federation](https://docs.nestjs.com/graphql/federation) splits one graph across services. Skip it until one service is too big
- A gateway is a class that handles socket events. Dependency injection still works. Throw `WsException`, not `HttpException`
- The platform adapter is Socket.IO by default. You can bring another [WebSocket adapter](https://docs.nestjs.com/websockets/adapter)
- Authenticate the socket. A client who can open the connection is not automatically allowed to join a room
- Server-sent events are the simpler push channel when the client only listens

## Lab

Add one query that lists todos and one mutation that creates one, both calling `TodosService`. Then add a gateway that broadcasts `todo.created` to connected clients. Connect with a small script or a web client and confirm a REST create shows up on the socket.

## Before you move on

You can explain when you would add GraphQL beside REST, and what a socket handler must check before it trusts the client.

Official tutorials: [GraphQL API](https://docs.nestjs.com/tutorials/graphql-api), [real-time chat](https://docs.nestjs.com/tutorials/realtime-chat).
