---
{
  "title": "Events, queues, mail, and storage",
  "excerpt": "Work that should not run inside the request that triggered it.",
  "order": 12
}
---

Read [Events](https://docs.nestjs.com/application/events), [Queues](https://docs.nestjs.com/application/queues), [Task scheduling](https://docs.nestjs.com/application/task-scheduling), [Mail](https://docs.nestjs.com/application/mail), and [File storage](https://docs.nestjs.com/application/file-storage).

## What to study

- `@nestjs/event-emitter` is in-process. A listener runs in the same process after you emit. It does not survive a crash and it does not reach another instance
- `@nestjs/bullmq` is the queue package. The job is stored in Redis, a worker runs it, and a failure can retry. Use this when the work must outlive the request: email, image processing, a webhook you send to someone else
- `@nestjs/schedule` runs a cron, an interval, or a timeout. One instance must own a job that must not run twice. That is what distributed locks are for, in the next chapter
- `@nestjs/mail` sends rendered mail over SMTP or an API, and tests can read what would have been sent
- `@nestjs/storage` writes to a local disk or S3-compatible storage and can mint a signed URL
- `@nestjs/http-client` calls another service with `fetch`, timeouts, and retries. `@nestjs/axios` is the older client. Timeouts belong on that call
- The tutorial that ties mail and queues together: [Emails and background jobs](https://docs.nestjs.com/tutorials/background-jobs)

## Lab

On create, emit `todo.created`. A listener logs it. Move "send a mail" or a slow follow-up into a BullMQ job with one retry. Add a cron that logs once a minute, and confirm you know it would fire on every instance if you ran two.

## Before you move on

You can choose among an event, a queue, and a cron for a piece of work, and say what happens if the process dies halfway.

Also read: [HTTP client](https://docs.nestjs.com/application/http-client), [file uploads tutorial](https://docs.nestjs.com/tutorials/file-uploads).
