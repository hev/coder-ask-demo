---
id: "reference/api/schemas#codersdkprometheusconfig"
title: "Schemas"
heading: "codersdk.PrometheusConfig"
group: "Reference"
order: 1649
url: "/docs/reference/api/schemas#codersdkprometheusconfig"
anchor: "codersdkprometheusconfig"
terms: ["codersdk","prometheusconfig","configuration","block","prometheus","settings","coder","public","address","host","string","port","aggregate","agent","stats","collect","true","metrics","enable","serpent","hostport","aggregateagentstatsby","collectagentstats","collectdbmetrics","properties","name","type","required","restrictions","description","false","array","boolean"]
hash: "5d71a47967999d92ac69f1a41280656cacaecfd37eb9a39f3484e7913fa550e7"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"address\": {\n    \"host\": \"string\",\n    \"port\": \"string\"\n  },\n  \"aggregate_agent_stats_by\": [\n    \"string\"\n  ],\n  \"collect_agent_stats\": true,\n  \"collect_db_metrics\": true,\n  \"enable\": true\n}","chunkId":"reference/api/schemas#codersdkprometheusconfig"},{"kind":"code","literal":"address","chunkId":"reference/api/schemas#codersdkprometheusconfig"},{"kind":"code","literal":"aggregate_agent_stats_by","chunkId":"reference/api/schemas#codersdkprometheusconfig"},{"kind":"code","literal":"collect_agent_stats","chunkId":"reference/api/schemas#codersdkprometheusconfig"},{"kind":"code","literal":"collect_db_metrics","chunkId":"reference/api/schemas#codersdkprometheusconfig"},{"kind":"code","literal":"enable","chunkId":"reference/api/schemas#codersdkprometheusconfig"},{"kind":"value","literal":"codersdk.PrometheusConfig","chunkId":"reference/api/schemas#codersdkprometheusconfig"},{"kind":"value","literal":"serpent.HostPort","chunkId":"reference/api/schemas#codersdkprometheusconfig"}]
sources: [{"chunkId":"reference/api/schemas#codersdkprometheusconfig","url":"/docs/reference/api/schemas#codersdkprometheusconfig","anchor":"codersdkprometheusconfig"}]
---

Configuration block for prometheus settings in the Coder SDK / public API.
