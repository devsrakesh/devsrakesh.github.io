---
{
  "title": "AWS foundations",
  "excerpt": "Accounts, IAM, a private network, compute, storage, and a load balancer in one region.",
  "order": 6
}
---

Use one region and learn it properly. This outline uses the India region as the default, because that is where the practice deploys should live unless you have a reason to choose another.

## What to study

- An account, a region, an availability zone, and why one zone is not high availability
- IAM users, roles, and policies. Prefer roles for workloads. Do not put access keys in a container
- A VPC: public and private subnets, route tables, an internet gateway, and NAT only if something private must call out
- Security groups as the firewall for each workload
- EC2 as a virtual machine you already know how to operate from chapter 1
- S3 for objects. Keep media private and put CloudFront in front when the world must read it
- A load balancer, target health, and a TLS certificate on the listener
- CloudWatch for the basic metrics AWS already emits

## Lab

Draw the network before you create it. Then build a VPC, place a private workload behind a load balancer, and confirm the instance has no public address. Store a file in a private bucket and read it with a role, not a key.

## Before you move on

You can explain which subnet a task lives in, which security group allows the load balancer to reach it, and how it gets credentials.
