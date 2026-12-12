---
{
  "title": "Trishul: the design, the delivery, and the monitoring",
  "date": "2026-12-12",
  "excerpt": "How a white-label platform for many builders runs on shared AWS services, ships through per-app pipelines, and is watched with Prometheus and Grafana.",
  "category": "Case study",
  "tags": [
    "AWS",
    "ECS",
    "DevOps",
    "Monitoring"
  ]
}
---

Trishul is a white-label platform for real-estate builders. Many builders share one system. Each builder gets branded apps and its own domains. Adding a builder must not mean new servers, and a custom domain must get secure certificates (HTTPS) on its own. Hosting stays in the India region of Amazon Web Services (AWS). A legacy app on Elastic Compute Cloud (EC2) was still in daily use while this platform was designed.

## Design

A builder is a tenant in the database, on shared services. Bringing one on is database records plus a Domain Name System (DNS) alias. There is no new server and no new load balancer.

<figure class="story-figure">
  <figcaption>Design rules</figcaption>
  <ul class="app-grid">
    <li><span>01</span><strong>One tenant model</strong><em>A builder is rows in the database, not a new stack</em></li>
    <li><span>02</span><strong>One front door</strong><em>A single load balancer for every builder</em></li>
    <li><span>03</span><strong>TLS on demand</strong><em>Certificates only for hosts the API already knows</em></li>
    <li><span>04</span><strong>Shared certificates</strong><em>Gateway replicas read the same files on EFS</em></li>
    <li><span>05</span><strong>No keys in tasks</strong><em>Each task uses its own IAM role</em></li>
    <li><span>06</span><strong>Tenant checked three times</strong><em>At the hostname, on the token, and in the service</em></li>
  </ul>
</figure>

The edge is an AWS Network Load Balancer in front of a Caddy gateway on Elastic Container Service (ECS). Caddy issues Transport Layer Security (TLS) certificates on demand for every builder subdomain and every verified custom domain. An application programming interface (API) "ask" endpoint approves only known hosts. Certificates live on Elastic File System (EFS), so every gateway replica shares them. The gateway asks the API which app serves each hostname. That list is the domain registry.

Six apps sit behind that gateway: a builder admin, a sales and sourcing manager app, a channel-partner progressive web app (PWA), a public property site per builder, a platform super-admin, and an artificial intelligence (AI) property search.

## Architecture

<figure class="story-figure">
  <figcaption>How a request reaches the data</figcaption>
  <ol class="flow">
    <li><span>1</span><div><strong>Users</strong><em>Buyers, brokers, managers, builder admins</em></div></li>
    <li><span>2</span><div><strong>Network Load Balancer</strong><em>The front door in AWS</em></div></li>
    <li><span>3</span><div><strong>Caddy gateway</strong><em>On ECS. Issues TLS for each known domain.</em></div></li>
    <li><span>4</span><div><strong>The app for that hostname</strong><em>API, worker, Next.js, or the partner PWA</em></div></li>
    <li><span>5</span><div><strong>Data</strong><em>MongoDB Atlas, Valkey, and S3 via CloudFront</em></div></li>
  </ol>
</figure>

Compute is ECS Fargate. Services talk over ECS Service Connect. A NestJS API and a NestJS worker use the same image and take different roles. Next.js frontends, a Vue PWA, the gateway, Prometheus, and Grafana run with them.

MongoDB Atlas holds the records. ElastiCache Valkey holds sessions, locks, and realtime fan-out. Media sits in a private Simple Storage Service (S3) bucket behind CloudFront. The database stores the object key. A second S3 bucket holds large job payloads. Media can be read only through CloudFront. The gateway blocks internal endpoints.

Background work is a clock. EventBridge Scheduler sends a tick every minute into Simple Queue Service (SQS). Workers decide which of about 35 handlers are due, from every 10 seconds out to weekly. Imports use a second SQS queue, with large payloads in S3. DynamoDB leases stop duplicate deliveries and overlapping sweeps. Dead-letter queues can be redriven. Heavy daily and weekly jobs run as ECS scheduled tasks.

Realtime is Socket.IO, fanned out over Valkey. Permissions are checked again for every recipient. Websocket upgrades were slipping through the gateway's auth check, so the upgrade headers are stripped on that auth sub-request.

ECS Service Connect only sees services that existed when a deployment started. A newly added app answered 502 until the gateway was redeployed. The gateway now redeploys on its own whenever the service list changes.

<figure class="story-figure">
  <figcaption>Shape of the platform</figcaption>
  <ul class="stat-grid">
    <li><strong>6</strong><span>Apps on the shared platform</span></li>
    <li><strong>about 80</strong><span>Backend modules</span></li>
    <li><strong>about 890</strong><span>API routes</span></li>
    <li><strong>87</strong><span>Active database collections</span></li>
    <li><strong>35</strong><span>Scheduled jobs</span></li>
    <li><strong>2</strong><span>Environments, dev and production</span></li>
  </ul>
</figure>

## DevOps

Terraform is split into bootstrap, core, and apps. State is separate per environment and per app, with mock-plan tests.

<figure class="story-figure">
  <figcaption>How an app ships</figcaption>
  <ol class="flow">
    <li><span>1</span><div><strong>GitHub Actions</strong><em>Each app has its own pipeline</em></div></li>
    <li><span>2</span><div><strong>Build</strong><em>Image built from that app's repository</em></div></li>
    <li><span>3</span><div><strong>ECR</strong><em>Immutable tags, and a scan on push</em></div></li>
    <li><span>4</span><div><strong>ECS rolling deploy</strong><em>Circuit breaker rolls the service back if the new tasks fail</em></div></li>
  </ol>
</figure>

Dev deploys on its own. Production is a manual release from main. Identity and Access Management (IAM) task roles mean there are no access keys in containers.

The AWS account had only a 6–8 virtual CPU (vCPU) Fargate quota, so a deploy could not place tasks. While the quota increase was pending, Spot capacity covered the rollout, because Spot has its own quota, and tasks went out one at a time.

EventBridge scheduling broke once because Terraform's jsonencode escaped the angle brackets in the scheduled-time placeholder. The schedule is now a heredoc, with a regression test so that escape cannot come back quietly.

## Monitoring

Prometheus scrapes every task and remote-writes to Amazon Managed Prometheus. Grafana shows 20 dashboards. Blackbox probes cover HTTPS, TLS expiry, and database readiness. CloudWatch alarms and ECS event history go to Simple Notification Service (SNS) email.

<figure class="story-figure">
  <figcaption>What is watched, and where it lands</figcaption>
  <ol class="flow">
    <li><span>1</span><div><strong>Every ECS task</strong><em>Prometheus scrapes the task</em></div></li>
    <li><span>2</span><div><strong>Amazon Managed Prometheus</strong><em>Remote write from each scrape</em></div></li>
    <li><span>3</span><div><strong>Grafana</strong><em>20 dashboards on top of that store</em></div></li>
    <li><span>4</span><div><strong>Blackbox probes</strong><em>HTTPS, certificate expiry, and database readiness</em></div></li>
    <li><span>5</span><div><strong>SNS email</strong><em>CloudWatch alarms and ECS event history</em></div></li>
  </ol>
</figure>

Two monitoring follow-ups are still open. Metrics should be filtered before they are sent to Managed Prometheus. Alarms that broke when Container Insights was turned off still need a fix.
