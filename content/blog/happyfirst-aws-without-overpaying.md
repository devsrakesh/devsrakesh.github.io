---
{
  "title": "HappyFirst: what the metrics let me cut on AWS",
  "date": "2026-12-12",
  "excerpt": "Realtime video, a self-hosted log stack, and autoscaling in Mumbai, sized from measurements. The EFS log store was about $5 a day before I changed how it was billed.",
  "category": "Case study",
  "tags": [
    "AWS",
    "ECS",
    "Terraform",
    "Cost",
    "Fargate"
  ]
}
---

The log stack was the line I noticed first. Elastic throughput on Elastic File System (EFS) bills for every gigabyte read or written, and a log store writes a little all day. That was about $5 a day per file system: about $155 a month in prod and about $150 in dev, for throughput on a single node.

I am the only DevOps engineer on HappyFirst. The account is in ap-south-1, Mumbai, because most users are in India.

- EFS provisioned throughput: about $13 a month in prod and $6.60 in dev, against about $155 and $150 on Elastic.
- Valkey holds about 12 MB at about 0.5% CPU, so it is a `cache.t4g.micro`.
- LiveKit peaks near 2% CPU and 60 MB, so prod is 0.5 vCPU and 1 GB, not 1 vCPU and 2 GB.
- One on-demand Fargate task stays up in prod. Extra tasks are Spot. Dev is all Spot.
- No NAT gateway. Public IPv4 can erase the hourly saving. The account totals are still [NEED: Cost Explorer, Nov and Dec 2026].

[NEED: one sentence on what HappyFirst is for, beyond the three apps below.]

[NEED: users, requests per day, or an explicit note that scale stays unpublished.]

## What I had to run

HappyFirst is three applications. A Next.js 16 site, a Next.js 16 admin panel, and a Node.js API on Express 5 with Socket.io. MongoDB Atlas holds the data, outside AWS. Firebase handles sign-in and push. Realtime audio and video run on LiveKit, which I host myself.

The API image bakes in an embedding model through onnxruntime, for the AI features. The process sits at about 2% CPU and still needs about 460 MB of memory. The image is Debian slim, not Alpine, because onnxruntime needs glibc. The container runs as a user that is not root.

Dev and prod are fully separate in one AWS account: own VPC, own cluster, own state. Dev is for four developers. It should not share prod's network, and it should not copy prod's bill.

## How a request moves

<figure class="story-figure">
  <figcaption>HappyFirst in ap-south-1</figcaption>
  <ol class="flow">
    <li><span>1</span><div><strong>Users in India</strong><em>DNS in Route 53</em></div></li>
    <li><span>2</span><div><strong>One shared ALB, plus a prod NLB</strong><em>Host routing for the site, API, admin, Kibana, and LiveKit signaling. TURN over TLS uses a Network Load Balancer and ACM, in prod only.</em></div></li>
    <li><span>3</span><div><strong>ECS on Fargate, ARM64</strong><em>Web, API, admin, LiveKit, a single-node ELK stack, and Prometheus with Grafana</em></div></li>
    <li><span>4</span><div><strong>Data next to the tasks</strong><em>Valkey, encrypted EFS for the log indices, S3 and CloudFront for uploads</em></div></li>
    <li><span>5</span><div><strong>Outside the VPC</strong><em>MongoDB Atlas. Firebase for auth and push.</em></div></li>
    <li><span>6</span><div><strong>Alerts</strong><em>CloudWatch alarms to SNS, a small Python Lambda, then Brevo email</em></div></li>
  </ol>
</figure>

The VPC is public only: two public subnets, two availability zones, an internet gateway, no NAT gateway. Tasks get public IPs, and security groups do the isolation. A free S3 gateway endpoint keeps S3 and ECR layer traffic off the internet path.

```hcl
resource "aws_vpc_endpoint" "s3" {
  vpc_id            = aws_vpc.this.id
  service_name      = "com.amazonaws.${local.region}.s3"
  vpc_endpoint_type = "Gateway"
  route_table_ids   = [aws_route_table.public.id]
}
```

One Application Load Balancer does host-based routing for the site, the API, the admin panel, Kibana, and LiveKit signaling. On the admin hostname, `/api/v1/*` goes straight to the API target group. The admin panel does not need its own load balancer, and the browser calls the API on the same origin.

LiveKit tasks are on public networking so ICE can use UDP and TCP, and so TURN can use UDP 3478. TURN over TLS goes through a Network Load Balancer with an ACM certificate, and only in prod. Dev still has TURN over UDP. I did not pay for a second TLS load balancer so four developers could test calls.

Cache is ElastiCache Valkey 8, one `cache.t4g.micro`, with TLS and AUTH. Database 0 is LiveKit. Database 1 is the API.

Uploads go to S3 and out through CloudFront, Origin Access Control, price class 200 (India edges included). The API stores the object path and builds the URL on read, so the media domain can change without a migration. A reusable SQS module gives every queue a dead-letter queue and would inject `SQS_<NAME>_URL`. No queue is in use yet.

## Terraform in three layers

Terraform 1.16 is split into three roots per environment, applied in order: `01-network`, then `02-platform`, then `03-workloads`. Each root has its own state. That is six state files. Modules are `network`, `platform`, `workloads`, and `supporting-services`. A stack reads the layer under it through outputs, and it does not reach back.

The split matches how often things change. The network almost never changes. The platform (cluster, load balancer, IAM, certificates, DNS, observability, LiveKit, ELK, Valkey) changes sometimes. Workload size, environment variables, and scaling change weekly. A bad apply in the workloads root cannot edit the VPC.

<figure class="story-figure">
  <figcaption>What each layer is allowed to change</figcaption>
  <ul class="app-grid">
    <li><span>01</span><strong>Network</strong><em>VPC, subnets, routes, the S3 endpoint. Almost never.</em></li>
    <li><span>02</span><strong>Platform</strong><em>Cluster, ALB, IAM, certificates, DNS, LiveKit, ELK, Valkey.</em></li>
    <li><span>03</span><strong>Workloads</strong><em>Task size, env, scaling. This is the weekly layer.</em></li>
    <li><span>04</span><strong>Six states</strong><em>Dev and prod each have all three roots.</em></li>
  </ul>
</figure>

I migrated an older two-layer layout with an audited script and `moved` blocks. The plan after the move showed zero resource changes. I snapshot state before a risky apply. A `tf.sh` wrapper checks the environment and the stack name first. Every pull request runs `terraform fmt -check` and `terraform validate` on all six roots.

State is still local, with a private backup. An encrypted, versioned S3 backend is planned, and a bootstrap folder is reserved for it. I am not pretending the state is remote.

Terraform is the only source of container environment: variables, then the task definition, then the process. The frontend build reads that same task definition.

A check script starts short-lived tasks inside the VPC and tests Valkey TLS, Elasticsearch credentials, a rejected login, Logstash ingestion, retention, Kibana auth, and indexed CloudWatch events. Healthy signaling is not proof that media works.

## Fargate, Graviton, and Spot

I did not use EKS, EC2 hosts, RDS, or a second region. The control-plane cost and the patching do not pay for themselves at this size, and the database is already Atlas.

LiveKit and ELK did start on EC2. I moved both to Fargate behind a cutover flag that kept the old routing until the new services passed checks, and I removed the old hosts only after that.

Every task is ARM64, on Graviton. A comment in the Terraform says the saving is about 45%. Public price comparisons are often quoted nearer 20% less per vCPU-hour and per GB-hour than x86 Fargate. I have not locked either figure to the Mumbai price list. [VERIFY ap-south-1: Fargate ARM64 versus x86, per vCPU-hour and per GB-hour.] The part I did make easy was the build. GitHub Actions uses ARM runners (`ubuntu-24.04-arm`) and builds `linux/arm64` with no QEMU. Images are pushed to ECR with the git SHA and an environment tag. The workflow forces a new ECS deployment and waits until the service is stable.

Fargate Spot is spare capacity at a discount AWS can reclaim with about a two-minute warning. [VERIFY ap-south-1: Spot versus on-demand.] In prod, each user-facing service keeps one on-demand task and runs the rest on Spot, so an interruption cannot empty the load balancer. Dev is all Spot. ECS replaces an interrupted task within minutes, which is fine for four developers.

```hcl
backend = {
  cpu               = 512
  memory            = 1024
  capacity_provider = "FARGATE"
  spot_above_base   = true
  min_tasks         = 2
  max_tasks         = 4
  cpu_scale_target  = 60
}
```

Autoscaling is target tracking on average CPU. Scale out waits 60 seconds. Scale in waits 300 seconds. Terraform ignores `desired_count`, so an apply does not fight the scaler.

Prod API is 0.5 vCPU and 1 GB, between 2 and 4 tasks, scaling at 60% CPU. The site is 0.25 vCPU and 0.5 GB, same task range and the same Spot pattern. Admin is 0.25 vCPU and 0.5 GB, one on-demand task. Dev runs one Spot task for each of those, and the dev API is 0.25 vCPU and 1 GB.

## Stateful work on Fargate

LiveKit in prod is 0.5 vCPU and 1 GB, ARM, on-demand. It was 1 vCPU and 2 GB on x86. It peaks around 2% CPU and about 60 MB of memory, which is why the smaller size was safe. Dev LiveKit is 0.25 vCPU and 0.5 GB, ARM, on Spot.

Logs go CloudWatch, Filebeat, Logstash, Elasticsearch, Kibana: one node on Fargate. Indices sit on encrypted EFS, IAM-authorized TLS mounts, separate access points, so a replaced task keeps the data. Index lifecycle deletes old indices. Only one task writes that directory, so a deploy stops the old task first. Prod ELK is 1 vCPU and 8 GB, ARM, on-demand. It was 2 vCPU and 8 GB on x86. Ingestion held. Kibana is slower, and a restart takes about 15 minutes. Dev is the same size, on Spot.

Valkey was a `cache.t4g.small`. It holds about 12 MB and runs at about 0.5% CPU, so both environments are now `cache.t4g.micro`.

```hcl
valkey_node_type = "cache.t4g.micro"   # ~12 MB used, ~0.5% CPU
livekit = { cpu = 512, memory = 1024, cpu_architecture = "ARM64" }
elk     = { cpu = 1024, cpu_architecture = "ARM64", efs_provisioned_mibps = 2 }
```

Prometheus and Grafana run as one Spot task each in prod. Prometheus keeps 7 days. In dev they are set to zero tasks. The configuration is still there. One flag turns them back on.

I did not cut two things the graphs would not support. Dev ELK stays at 8 GB because memory peaks around 72%. The dev API stays at 1 GB because the embedding model needs about 460 MB. The rule I want to keep is: cut what the metric shows, not whatever is larger than the smallest size on the price page.

## The cost pass

The first Terraform for both environments landed on 13 October 2026: VPC, ECS, the load balancer, ECR, IAM, DNS and certificates, Prometheus and Grafana, and optional CloudFront. On 17 November I added self-hosted ELK, LiveKit, Valkey, and EFS, and started leaving EC2. On 30 November the admin panel joined the same load balancer. On 3 December the cost pass was several small applies, each after a state snapshot: ARM, Spot above the base, provisioned EFS, the sizes above, a thinner dev, and Secrets Manager removed.

The account totals are not in this draft. I want November against December, equal length, split by environment.

| | Prod | Dev |
|---|---|---|
| November 2026, before the pass | [NEED: Cost Explorer prod total] | [NEED: Cost Explorer dev total] |
| December 2026, after the pass | [NEED: Cost Explorer prod total] | [NEED: Cost Explorer dev total] |

[NEED: the top three Cost Explorer line items after the pass.]

The line I can already account for is EFS.

Prod is now 2 MiB/s provisioned. Dev is 1 MiB/s. I also cut the IO: Logstash uses an in-memory queue, and indices refresh and fsync every 30 seconds. Watch `MeteredIOBytes` and raise the rate if it saturates. Throughput can be lowered only once every 24 hours.

<figure class="story-figure">
  <figcaption>EFS throughput, per file system, approximate</figcaption>
  <div class="spend-pair">
    <div>
      <span>Prod</span>
      <strong>$13</strong>
      <em>per month at 2 MiB/s provisioned. Elastic was about $155.</em>
    </div>
    <div>
      <span>Dev</span>
      <strong>$6.60</strong>
      <em>per month at 1 MiB/s provisioned. Elastic was about $150.</em>
    </div>
  </div>
  <p class="spend-note">About $5 a day was the Elastic charge that started the pass.</p>
</figure>

The other cuts, with the evidence and the tradeoff:

| Change | Why it was safe | What I gave up |
|---|---|---|
| Valkey `t4g.small` to `t4g.micro` | About 12 MB used, about 0.5% CPU | No headroom if the keyspace grows a lot. I will resize from the same graphs. |
| LiveKit 1 vCPU / 2 GB to 0.5 vCPU / 1 GB | Peaks near 2% CPU and 60 MB | A busier call day can force a resize. It stays on-demand in prod. |
| ELK 2 vCPU to 1 vCPU, still 8 GB | Ingestion held. Memory was the tight resource, not CPU. | Kibana is slower. A restart is about 15 minutes. |
| ARM64 on every task | Native ARM builds, images that run on Graviton | The price delta is [VERIFY ap-south-1], not the 45% comment in the code. |
| Spot above one on-demand task | The base task keeps a healthy target | A two-minute interruption can drop the extra tasks. Dev is all Spot. |
| No NAT gateway | Tasks have public IPs. S3 and ECR use the free gateway endpoint. | Security groups have to be strict. The net dollars are below. |
| Dev with the lights off | Four developers, not customers | No Prometheus or Grafana until I turn the flag on. No TURN-TLS load balancer. Retention is 7 days. Valkey snapshots are 1 day. |
| One ALB, price class 200, short retention | Five hostnames fit on one balancer. India edges cover the users. | A bad listener rule affects more than one app. Users far from those edges are not the audience. |

My notes say no NAT gateway saves about $32 a month per environment. [VERIFY ap-south-1: the NAT hourly charge.] Public IPv4 is $0.005 an hour per task address, $3.65 over a 730-hour month.

Prod is 9 tasks at the floor (API 2, site 2, admin, LiveKit, ELK, Prometheus, Grafana) and 13 at the ceiling (API 4 and site 4). That is about $33 to $47 of public IPv4 against a $32 NAT hourly line, if the note holds. On the hourly charge alone, prod can be a wash. Dev is 5 tasks, about $18 of public IPv4, so the hourly comparison still favors no NAT by about $14.

NAT data processing is not in that sum. [NEED: those gigabytes, or the old NAT line in Cost Explorer, before I call this a net saving.] The free S3 endpoint is the clean part: layer pulls and object traffic never had a NAT path to take.

Retention is a cost control I can explain without a price lookup. Prod keeps logs and backups for 30 days. Dev keeps them for 7, and Valkey snapshots for 1 day. Prometheus keeps 7 days. ECR scans on push. Untagged images expire after one day, and each repository keeps the last 20 images.

```hcl
rules = [
  { rulePriority = 1, selection = { tagStatus = "untagged", countType = "sinceImagePushed",
    countUnit = "days", countNumber = 1 }, action = { type = "expire" } },
  { rulePriority = 2, selection = { tagStatus = "any", countType = "imageCountMoreThan",
    countNumber = 20 }, action = { type = "expire" } },
]
```

Alerts go CloudWatch, SNS, a small Python Lambda, then Brevo. They fire for ALB 5xx, application 5xx, zero healthy targets (LiveKit after 6 minutes, Kibana after 20 minutes), and tasks that crash, fail health checks, or fail to start. Deploys, scale-in, and Spot interruptions send nothing. [VERIFY: Brevo free-tier limits against this volume.]

## Tradeoffs I am keeping

The log stack is one node. If that task or that volume fails, search fails with it. I accepted that at this size. I did not accept two writers on one data directory.

State is local, with a private backup. A lost disk is a real failure mode. Remote state is planned, not done.

Public task IPs are the price of skipping NAT. Security groups are the control. That is not a private subnet.

Spot will interrupt. The on-demand base is why prod still has a healthy target. Dev can be empty for a few minutes.

I am not writing up where credentials live. [NEED: A, describe the Secrets Manager removal as a tradeoff I accepted; B, say the move is to SSM Parameter Store; or C, leave secrets out of the public piece. This draft uses C.]

## Deploys and the inbox

Each app has its own workflow. Dev deploys on a push to the dev branch. Prod is manual, from `main` only, and only an allow-list can start it.

An OIDC provider and role exist in Terraform. The workflows still use access keys in GitHub secrets. These deploys are not keyless.

The in-VPC tasks are how I recheck Valkey, Elasticsearch, and ingestion after a change. A healthy signaling port is not a working call.

## What is next

Encrypted, versioned remote state with locking, in the bootstrap folder I reserved. OIDC on the workflows, so the access keys can leave. A decision on credentials. A Compute Savings Plan once sizes stop moving. [VERIFY: Compute Savings Plans cover Fargate.]

I am not adding EKS, NAT, a second region, or always-on dev dashboards unless a graph says to.

## What I would do on another account this week

1. Open Cost Explorer for two full months and split prod from dev before changing anything.
2. Find any EFS file system on Elastic throughput that is written all day. Price Provisioned at the MiB/s you actually need, and remember you can lower it only once a day.
3. Graph CPU and memory for a week before you drop a size. If CPU is idle and memory is not, keep the memory.
4. Build ARM images on ARM runners.
5. On Fargate Spot, keep one on-demand task in front of users.
6. Price NAT against $0.005 an hour per public task IP, then add data processing. The hourly line can be a wash.
7. Put several hostnames on one ALB before you add a second balancer.
8. Shorten dev retention, and turn dev dashboards off when nobody is watching them.
9. Alarm on failed tasks and 5xx, not on deploys, scale-in, or Spot interruptions.
10. Validate every Terraform root in CI. Snapshot state before a move, and stop when the plan shows no resource changes.

HappyFirst is a small system, and I want it to stay one I can operate alone. The cuts that stuck are the ones a graph justified. The ones I skipped were already near their limit.
