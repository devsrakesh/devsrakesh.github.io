---
{
  "title": "Continuous delivery",
  "excerpt": "A pipeline that builds, tests, publishes an immutable image, and can roll back.",
  "order": 5
}
---

If a release depends on someone’s laptop, it is not a release process. The pipeline is the only way an image should reach a registry.

## What to study

- What a workflow runs on, and why the runner is not your machine
- Triggers: pull request versus push to `main`
- Jobs, steps, caching, and artifacts
- Tests that must pass before an image is published
- A container registry: immutable tags, a scan on push, and who may pull
- Environments and secrets kept in the CI system, not in the repository
- A manual approval before production
- Rollback: redeploy the previous immutable tag, and a circuit breaker that stops a bad rollout

## Lab

On every pull request, install dependencies, run tests, and build the image without pushing it. On `main`, push an image tagged with the commit SHA. Add a second job that deploys only when you approve it. Practice rolling back by deploying the previous SHA.

## Before you move on

You can point at the exact image that is in production, and you can put the previous image back without rebuilding.
