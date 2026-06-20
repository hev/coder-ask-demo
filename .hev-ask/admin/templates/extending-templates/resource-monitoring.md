---
id: "admin/templates/extending-templates/resource-monitoring"
title: "Resource Monitoring"
heading: null
group: "Administration"
order: 494
url: "/docs/admin/templates/extending-templates/resource-monitoring"
anchor: null
terms: ["introduces","resource","monitoring","block","agent","watches","memory","disk","conditions","alerts","users","overutilize","helping","prevent","disconnects","more","volumes","monitored","while","resources","coder","registry","terraform","monitor","workspace","dashboard","resourcesmonitoring","coderagent","provider","errors","alert","help","issues","specify","reported"]
hash: "4dec1a27ce2b0199096de703ccd5e30e97c1d3807f71297c36b7d88f03d562d0"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resources_monitoring","chunkId":"admin/templates/extending-templates/resource-monitoring"},{"kind":"code","literal":"coder_agent","chunkId":"admin/templates/extending-templates/resource-monitoring"},{"kind":"value","literal":"registry.terraform.io","chunkId":"admin/templates/extending-templates/resource-monitoring"}]
sources: [{"chunkId":"admin/templates/extending-templates/resource-monitoring","url":"/docs/admin/templates/extending-templates/resource-monitoring","anchor":null}]
---

Introduces a resource-monitoring block on the agent resource that watches for out-of-memory and out-of-disk conditions and alerts users who overutilize memory or disk, helping prevent agent disconnects; one or more volumes can be monitored for disk alerts while memory alerts are per-agent.
