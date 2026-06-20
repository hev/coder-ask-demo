---
title: "Metrics"
description: "Learn about Coder's logs"
group: "Administration"
order: 158
---

Coder exposes many metrics which give insight into the current state of a live
Coder deployment. Our metrics are designed to be consumed by a
[Prometheus server](https://prometheus.io/).

If you don't have an Prometheus server installed, you can follow the Prometheus
[Getting started](https://prometheus.io/docs/prometheus/latest/getting_started/)
guide.

## Setting up metrics

To set up metrics monitoring, please read our
[Prometheus integration guide](/docs/admin/integrations/prometheus). The following
links point to relevant sections there.

- [Enable Prometheus metrics](/docs/admin/integrations/prometheus#enable-prometheus-metrics)
  in the control plane
- [Enable the Prometheus endpoint in Helm](/docs/admin/integrations/prometheus#kubernetes-deployment)
  (Kubernetes users only)
- [Configure Prometheus to scrape Coder metrics](/docs/admin/integrations/prometheus#prometheus-configuration)
- [See the list of available metrics](/docs/admin/integrations/prometheus#available-metrics)
