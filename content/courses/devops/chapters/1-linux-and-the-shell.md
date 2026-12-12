---
{
  "title": "Linux and the shell",
  "excerpt": "Processes, files, permissions, systemd, and a shell you can use without guessing.",
  "order": 1
}
---

A server is a Linux machine. Everything later in this path — containers, pipelines, and Kubernetes — assumes you can read what that machine is doing.

## What to study

- The filesystem: `/etc`, `/var`, `/home`, `/tmp`, and why logs usually live under `/var/log`
- Users, groups, and permissions: `chmod`, `chown`, and why a service should not run as root
- Processes: `ps`, `top`, signals, and the difference between a foreground job and a daemon
- systemd: unit files, `systemctl status`, `journalctl`, enable on boot, and restart after failure
- Packages and updates on a Debian-family system
- The shell: pipes, redirects, exit codes, variables, and a short script with `set -euo pipefail`
- SSH: keys instead of passwords, and a config file so hosts have names
- Disk and memory: `df`, `du`, `free`, and what “no space left” usually means

## Lab

On a local virtual machine or a small cloud instance, install a package, run it under systemd, break the unit file on purpose, and recover it from the journal. Write a shell script that checks disk use and exits non-zero when a path is too full.

## Before you move on

You can explain a running process, read its logs, change its permissions, and restart it without rebooting the machine.
