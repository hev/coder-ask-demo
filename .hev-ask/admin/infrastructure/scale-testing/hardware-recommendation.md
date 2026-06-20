---
id: "admin/infrastructure/scale-testing#hardware-recommendation"
title: "Scale Testing"
heading: "Hardware recommendation"
group: "Administration"
order: 113
url: "/docs/admin/infrastructure/scale-testing#hardware-recommendation"
anchor: "hardware-recommendation"
terms: ["hardware","recommendation","gives","detailed","sizing","guidance","part","coder","deployment","covering","control","plane","node","memory","user","scaling","formula","workspace","proxy","provisioner","relative","concurrent","builds","data","limits","stresses","keeping","latency","recommends","disabling","autoscaling","nodes","while","allowing","coderd","vcpu","build","prometheus","collect","agent"]
hash: "692a588896881e2af06f1dbeef727dc2537b3382ee144feeb7af3e773f47b674"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coderd","chunkId":"admin/infrastructure/scale-testing#hardware-recommendation"},{"kind":"code","literal":"1 vCPU x 2 GB memory","chunkId":"admin/infrastructure/scale-testing#hardware-recommendation"},{"kind":"code","literal":"1 vCPU x 1 GB memory x 2 concurrent workspace build","chunkId":"admin/infrastructure/scale-testing#hardware-recommendation"},{"kind":"code","literal":"1 vCPU x 2 GB memory x 1 workspace","chunkId":"admin/infrastructure/scale-testing#hardware-recommendation"},{"kind":"flag","literal":"--prometheus-collect-agent-stats","chunkId":"admin/infrastructure/scale-testing#hardware-recommendation"},{"kind":"flag","literal":"--disable-direct-connections","chunkId":"admin/infrastructure/scale-testing#hardware-recommendation"},{"kind":"value","literal":"0.1","chunkId":"admin/infrastructure/scale-testing#hardware-recommendation"},{"kind":"value","literal":"0.5-8","chunkId":"admin/infrastructure/scale-testing#hardware-recommendation"},{"kind":"value","literal":"e.g","chunkId":"admin/infrastructure/scale-testing#hardware-recommendation"},{"kind":"value","literal":"0.5","chunkId":"admin/infrastructure/scale-testing#hardware-recommendation"}]
sources: [{"chunkId":"admin/infrastructure/scale-testing#hardware-recommendation","url":"/docs/admin/infrastructure/scale-testing#hardware-recommendation","anchor":"hardware-recommendation"}]
---

Gives detailed hardware-sizing guidance for each part of a Coder deployment, covering control-plane node sizing and a CPU/memory-per-user scaling formula, workspace proxy sizing, provisioner sizing relative to concurrent builds, and workspace data-plane limits. Stresses keeping API latency low and recommends disabling autoscaling for control-plane and proxy nodes while allowing autoscaling for workspace nodes.
