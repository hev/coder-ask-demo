---
id: "admin/templates/extending-templates/process-priority#troubleshooting"
title: "Improving Agent Resiliency"
heading: "Troubleshooting"
group: "Administration"
order: 486
url: "/docs/admin/templates/extending-templates/process-priority#troubleshooting"
anchor: "troubleshooting"
terms: ["troubleshooting","covers","process","priority","management","failures","adjusting","score","permission","dumpable","issues","niceness","needs","scheduling","capability","automatic","stripping","feature","variables","nested","agents","verify","enabled","agent","effect","macos","windows","linux","only","failed","adjust","proc","self","prctl","nice","coder","prio","mgmt","adjustment","fails"]
hash: "9a9a71c8539a1dbff618163be9d4b8e8661c878183df0e0f50f18452ae308eee"
mode: "agent-primary"
facts: [{"kind":"code","literal":"\"process priority management enabled\"\n\"process priority management not enabled (linux-only)\"","chunkId":"admin/templates/extending-templates/process-priority#troubleshooting"},{"kind":"code","literal":"failed to adjust oom score","chunkId":"admin/templates/extending-templates/process-priority#troubleshooting"},{"kind":"code","literal":"/proc/self/oom_score_adj","chunkId":"admin/templates/extending-templates/process-priority#troubleshooting"},{"kind":"code","literal":"prctl","chunkId":"admin/templates/extending-templates/process-priority#troubleshooting"},{"kind":"code","literal":"failed to adjust niceness","chunkId":"admin/templates/extending-templates/process-priority#troubleshooting"},{"kind":"code","literal":"CAP_SYS_NICE","chunkId":"admin/templates/extending-templates/process-priority#troubleshooting"},{"kind":"code","literal":"CODER_PROC_NICE_SCORE","chunkId":"admin/templates/extending-templates/process-priority#troubleshooting"},{"kind":"code","literal":"CODER_PROC_*","chunkId":"admin/templates/extending-templates/process-priority#troubleshooting"},{"kind":"code","literal":"CODER_PROC_PRIO_MGMT","chunkId":"admin/templates/extending-templates/process-priority#troubleshooting"},{"kind":"code","literal":"\u003clog-dir\u003e/coder-agent.log","chunkId":"admin/templates/extending-templates/process-priority#troubleshooting"}]
sources: [{"chunkId":"admin/templates/extending-templates/process-priority#troubleshooting","url":"/docs/admin/templates/extending-templates/process-priority#troubleshooting","anchor":"troubleshooting"}]
---

Covers troubleshooting process priority management: failures adjusting the OOM score (permission/dumpable issues) or niceness (needs the scheduling capability), automatic stripping of the feature's variables from nested agents, how to verify the feature is enabled from the agent log, and that it has no effect on macOS or Windows.
