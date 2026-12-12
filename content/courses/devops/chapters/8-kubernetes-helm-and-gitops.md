---
{
  "title": "Kubernetes, Helm, and GitOps",
  "excerpt": "Pods, services, ingress, a chart, and a deploy that Git applies for you.",
  "order": 8
}
---

Kubernetes is a scheduler for containers across machines. Learn the objects you will debug before you learn the ones you might never need.

## What to study

- Cluster, node, namespace, and the API server
- Pod, Deployment, Service, ConfigMap, Secret, and Ingress
- Requests and limits, and what happens when a pod is over its memory limit
- Probes: startup, readiness, and liveness, and why a bad liveness probe restarts a healthy process
- Helm: a chart, values per environment, and `helm template` so you can read the YAML before you install it
- kubectl: get, describe, logs, and exec. Describe before you delete
- GitOps with Argo CD: the cluster reconciles to Git, and a manual edit on the cluster is drift
- A rollout that stops when new pods never become ready

## Lab

Run a local cluster. Package the sample app as a chart with separate dev values. Add a readiness probe that fails when a file is missing, and watch the Service stop sending traffic. Point Argo CD at the chart and change a value only through Git.

## Before you move on

You can say why a pod is pending, why it is not receiving traffic, and which Git commit the cluster is supposed to match.
