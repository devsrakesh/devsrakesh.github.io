---
{
  "title": "Run a small platform",
  "excerpt": "Put the earlier chapters on one system: many apps, one gateway, a pipeline, and a dashboard.",
  "order": 12
}
---

This is the end of the path. The point is not more tools. The point is one system you can draw, change through Git, and explain when it fails.

## What to build

Carry the sample app into a platform with these pieces:

- Two apps and one worker, from images built by their own pipelines
- A gateway or load balancer that routes by hostname
- TLS for each hostname you intend to serve
- Terraform for the network and the services, with separate state for dev and production
- Dev deploys from `main`. Production deploys only when you approve
- Prometheus scraping the tasks, one Grafana dashboard, a certificate probe, and an email alert
- A task role, a private bucket, and no access keys in the image
- A rollback you have performed once

## What to study while you build

- A domain registry: the gateway asks which app owns a hostname, and refuses names it does not know
- Shared certificates so a second gateway replica does not request its own
- Background jobs on a queue, with a lease so two workers do not do the same sweep
- A circuit breaker on the rolling deploy
- The difference between a platform you operate and a server you logged into once

## Exit checklist

You can draw the request path from the user to the data store. You can name the Git commit in production. You can show the dashboard for the last deploy. You can put the previous image back, and you can say what the alert will do if the certificate is about to expire.

Official references, when you want the source rather than a summary: the [Docker docs](https://docs.docker.com/), the [Terraform docs](https://developer.hashicorp.com/terraform/docs), the [AWS documentation](https://docs.aws.amazon.com/), the [Kubernetes docs](https://kubernetes.io/docs/home/), and the [Prometheus docs](https://prometheus.io/docs/introduction/overview/).
