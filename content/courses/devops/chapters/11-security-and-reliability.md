---
{
  "title": "Security and reliability",
  "excerpt": "Least privilege, secrets, backups, and a failure you have already rehearsed.",
  "order": 11
}
---

Reliability is what remains when a task dies, a zone is unhealthy, or a key leaks. Security is how few people and processes can cause that on purpose.

## What to study

- Least privilege in IAM: a task role that can touch one bucket, not the account
- Secrets: a manager or a parameter store, injected at runtime, never baked into an image
- Image scanning, dependency updates, and a base image you can rebuild
- Network paths: private subnets, security groups, and internal routes that the gateway refuses to publish
- Backups and restore drills for the database. A backup you have not restored is a hope
- Multiple tasks and more than one availability zone for anything a user waits on
- Timeouts, retries, and dead-letter queues so a failed job is visible
- A written rollback: the previous image tag, who may press it, and how you know it worked

## Lab

Remove every long-lived key from the sample app and give the task a role. Put the database password in a secret. Kill one task and confirm the load balancer keeps serving. Restore a database backup into a scratch instance and read one row back.

## Before you move on

You can list the credentials the running task has, and you have restored the data once.
