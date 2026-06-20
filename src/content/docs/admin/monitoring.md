---
title: "Monitoring"
description: "Configure security policy and audit your deployment"
group: "Administration"
order: 156
---

Learn about our the tools, techniques, and best practices to monitor your Coder
deployment.

## Quick Start: Observability Helm Chart

Deploy Prometheus, Grafana, Alert Manager, and pre-built dashboards on your
Kubernetes cluster to monitor the Coder control plane, provisioners, and
workspaces.

![Grafana Dashboard](https://raw.githubusercontent.com/coder/coder/v2.34.3/docs/images/admin/monitoring/grafana-dashboard.png)

Learn how to install & read the docs on the
[Observability Helm Chart GitHub](https://github.com/coder/observability)

## Table of Contents

- [Logs](/docs/admin/monitoring/logs): Learn how to access to Coder server logs, agent logs, and
  even how to expose Kubernetes pod scheduling logs.
- [Metrics](/docs/admin/monitoring/metrics): Learn about the valuable metrics to measure on a
  Coder deployment, regardless of your monitoring stack.
- [Health Check](/docs/admin/monitoring/health-check): Learn about the periodic health check and
  error codes that run on Coder deployments.
- [Connection Logs](/docs/admin/monitoring/connection-logs): Monitor connections to workspaces.
