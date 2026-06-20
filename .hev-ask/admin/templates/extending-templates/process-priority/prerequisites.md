---
id: "admin/templates/extending-templates/process-priority#prerequisites"
title: "Improving Agent Resiliency"
heading: "Prerequisites"
group: "Administration"
order: 485
url: "/docs/admin/templates/extending-templates/process-priority#prerequisites"
anchor: "prerequisites"
terms: ["prerequisites","lists","feature","linux","only","ignored","elsewhere","agent","needs","specific","capability","lower","nice","value","below","current","added","container","security","context","kubernetes","capabilities","other","operating","systems","capsysnice","required","securitycontext"]
hash: "931b79593e569f6c19a993e4532358ed4365646c6edf04031fc875feb8b4b91d"
mode: "agent-primary"
facts: [{"kind":"code","literal":"container {\n    security_context {\n      capabilities {\n        add = [\"CAP_SYS_NICE\"]\n      }\n    }\n  }","chunkId":"admin/templates/extending-templates/process-priority#prerequisites"},{"kind":"code","literal":"CAP_SYS_NICE","chunkId":"admin/templates/extending-templates/process-priority#prerequisites"}]
sources: [{"chunkId":"admin/templates/extending-templates/process-priority#prerequisites","url":"/docs/admin/templates/extending-templates/process-priority#prerequisites","anchor":"prerequisites"}]
---

Lists prerequisites: the feature is Linux-only (ignored elsewhere) and the agent needs a specific Linux capability to lower the nice value below its current value, added to the container's security context in Kubernetes.
