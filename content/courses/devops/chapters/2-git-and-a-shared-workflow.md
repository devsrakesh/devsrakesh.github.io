---
{
  "title": "Git and a shared workflow",
  "excerpt": "History you can trust, short-lived branches, and a main branch that stays releasable.",
  "order": 2
}
---

Delivery starts in Git. If the history is messy, the pipeline and the rollback story are messy too.

## What to study

- Commits, branches, remotes, and what `HEAD` points at
- Status, diff, add, commit, log, and show
- Merge and rebase, and when each one is the team rule
- Pull requests: a small diff, a description of the problem, and a check that must pass
- Protected `main`: no direct pushes, required review, required status checks
- Tags for a release, and why a moving branch is not a release name
- `.gitignore`, and what must never be committed: secrets, `.env`, keys, and build output
- Recovering a bad commit without rewriting shared history

## Lab

Create a repository with a README, a `.gitignore`, and a branch protection rule if you have a host that supports it. Open a pull request that changes one file. Tag `v0.1.0` after it merges.

## Before you move on

Someone else can clone the repository, see why a change landed, and check out the exact release you tagged.
