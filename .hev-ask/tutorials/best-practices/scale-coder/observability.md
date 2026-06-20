---
id: "tutorials/best-practices/scale-coder#observability"
title: "Scaling best practices"
heading: "Observability"
group: "Administration"
order: 2583
url: "/docs/tutorials/best-practices/scale-coder#observability"
anchor: "observability"
terms: ["observability","stresses","central","scaling","capture","retain","logs","infrastructure","metrics","expose","coder","provisioner","prometheus","watch","indicators","like","memory","database","tail","latency","integrate","dashboards","grafana","alerts","catch","problems","early","enable","true","collect","aggregate","agent","stats","name","false","coderd","request","latencies","seconds","query"]
hash: "c9b27335fe8388ab94c4771b51fd1be3386597ca62a0eb75e5a53c249a62e1d1"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_PROMETHEUS_ENABLE=true","chunkId":"tutorials/best-practices/scale-coder#observability"},{"kind":"code","literal":"CODER_PROMETHEUS_COLLECT_DB_METRICS=true","chunkId":"tutorials/best-practices/scale-coder#observability"},{"kind":"code","literal":"CODER_PROMETHEUS_AGGREGATE_AGENT_STATS_BY=agent_name","chunkId":"tutorials/best-practices/scale-coder#observability"},{"kind":"code","literal":"CODER_PROMETHEUS_COLLECT_AGENT_STATS=false","chunkId":"tutorials/best-practices/scale-coder#observability"},{"kind":"code","literal":"coderd_api_request_latencies_seconds","chunkId":"tutorials/best-practices/scale-coder#observability"},{"kind":"code","literal":"coderd_db_query_latencies_seconds","chunkId":"tutorials/best-practices/scale-coder#observability"},{"kind":"code","literal":"values.yaml","chunkId":"tutorials/best-practices/scale-coder#observability"}]
sources: [{"chunkId":"tutorials/best-practices/scale-coder#observability","url":"/docs/tutorials/best-practices/scale-coder#observability","anchor":"observability"}]
---

Stresses observability as central to scaling: capture and retain logs and infrastructure metrics, expose Coder and provisioner metrics via Prometheus, watch key indicators like CPU/memory and API/database tail latency, integrate dashboards like Grafana, and set alerts to catch problems early.
