---
{
  "title": "Infrastructure as code with Terraform",
  "excerpt": "Stacks, remote state, a plan you can review, and a change you can apply twice.",
  "order": 7
}
---

Clicking in the console does not survive the next environment. Terraform is the record of what the network and the services are supposed to be.

## What to study

- Providers, resources, variables, outputs, and data sources
- State: what it remembers, why it must be remote, and why it must be locked
- Separate stacks for bootstrap, shared core, and applications, with separate state per environment
- A plan as a review artifact. Apply only what the plan showed
- Modules for a pattern you will repeat, and when a module is too early
- `terraform fmt`, validate, and a mock plan in CI so a pull request cannot merge a broken configuration
- Importing an existing resource, and the damage of editing state by hand
- Naming and tags so a resource can be found six months later

## Lab

Recreate the chapter 6 network in Terraform. Store state remotely. Open a pull request that adds one security-group rule, and show the plan in the check. Apply it to a dev environment. Change the same input and apply again. The second apply should change nothing if you did not edit the code.

## Before you move on

Dev and production are the same modules with different inputs, and you can tell them apart from the state key and the tags.
