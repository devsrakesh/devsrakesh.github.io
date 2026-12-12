---
{
  "title": "ECS and Fargate",
  "excerpt": "A task definition, a service, a load balancer, and a rolling deploy that can stop itself.",
  "order": 9
}
---

Not every service needs a Kubernetes cluster. ECS on Fargate is a direct way to run the same image from your pipeline, without managing nodes.

## What to study

- A cluster, a task definition, and a service
- CPU and memory as the size of the task, and a health check the load balancer understands
- awsvpc networking: the task has its own address in the subnet
- A task role for AWS API calls, separate from the image
- Service Connect or a load-balancer target group, and when each one fits
- A rolling deployment and a circuit breaker that rolls back when new tasks fail health checks
- Logs to the collector you already chose, not only to the ECS console
- One image, two roles: the same build can be the API and the worker if the command differs

## Lab

Deploy the sample image to a Fargate service behind the load balancer from chapter 6. Use the commit SHA as the image tag. Ship a bad health check and confirm the circuit breaker returns the service to the previous task definition.

## Before you move on

You can deploy from the pipeline, name the task definition that is serving traffic, and put the previous one back.
