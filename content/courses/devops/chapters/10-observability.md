---
{
  "title": "Observability",
  "excerpt": "Metrics, logs, traces, probes, and an alert that a person can act on.",
  "order": 10
}
---

A deploy is not finished when the process starts. It is finished when you can tell, from outside the process, whether users are succeeding.

## What to study

- The three signals: metrics, logs, and traces, and which question each one answers
- RED and USE as checklists: rate, errors, duration; utilisation, saturation, errors
- Prometheus: a scrape target, a metric name, a label, and a query you can read aloud
- Remote write into Amazon Managed Prometheus when the scraper should not be the long-term store
- Grafana: one dashboard for the service, not twenty charts with no question
- Logs with a request id, shipped from stdout. ELK or CloudWatch Logs are both valid; pick one and stick to it
- Blackbox probes for HTTPS, certificate expiry, and whether the database accepts a connection
- Alerts to email or chat through SNS. Every alert needs an owner and a next step
- What not to page on: a metric that flaps, or a host metric the user cannot feel

## Lab

Expose a request counter and a latency histogram from the sample app. Scrape it with Prometheus. Build one Grafana dashboard with traffic, errors, and latency. Add a probe that fails when the certificate is inside its renewal window, and send that alert to yourself.

## Before you move on

Given a slow page, you can tell whether the app, the database, or the certificate path is the part that changed.
