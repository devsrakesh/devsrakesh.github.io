---
{
  "title": "Networking, DNS, and TLS",
  "excerpt": "How a request finds a host, which ports are open, and how HTTPS certificates get there.",
  "order": 3
}
---

Most production incidents that are called “the app is down” are name resolution, a closed port, a security group, or an expired certificate.

## What to study

- IP addresses, ports, TCP, and what a connection timeout means compared with a refused connection
- DNS records you will actually edit: `A`, `CNAME`, and a name that points at a load balancer
- HTTP and HTTPS: status codes, headers, and why a health check path must be cheap and specific
- TLS: a certificate, a private key, a chain, and what expiry looks like to a client
- Firewalls and security groups: inbound versus outbound, and least privilege for ports
- Load balancers: a listener, a target, and a health check
- Tools: `dig`, `curl -v`, `ss`, and reading a certificate with `openssl` or the browser

## Lab

Point a name at a local or cloud HTTP server. Serve it over HTTPS with a real or locally trusted certificate. Confirm the name, the port, and the expiry date from another machine. Then break the health check and watch the target go unhealthy.

## Before you move on

You can trace one request from the name in the browser to the process that answered, and you know which layer failed when it does not.
