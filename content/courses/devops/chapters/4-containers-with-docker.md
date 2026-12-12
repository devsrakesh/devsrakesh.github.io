---
{
  "title": "Containers with Docker",
  "excerpt": "Images, layers, a small runtime, and a compose file you can hand to someone else.",
  "order": 4
}
---

A container is a packaged process with its own filesystem. It is not a virtual machine, and it does not remove the need to understand Linux.

## What to study

- Image versus container, and what a layer is
- A Dockerfile: base image, `WORKDIR`, copy, install, `USER`, `EXPOSE`, `CMD`
- Build cache, and why the order of instructions changes rebuild time
- Tags, and why `latest` is a poor production name
- Ports, environment variables, and volumes
- Logs: the process writes to stdout and stderr, and the host collects them
- Docker Compose for a local app plus a database
- Image size, a non-root user, and a `.dockerignore`

## Lab

Containerise the small app from earlier chapters. Pin the base image. Run it as a non-root user. Add a health check. Bring the app and a database up with Compose, then tear them down without deleting the named volume by accident.

## Before you move on

A teammate can build the same image from the Dockerfile and get the same process listening on the same port.
