---
id: "reference/api/schemas#agentsdkpatchlogs"
title: "Schemas"
heading: "agentsdk.PatchLogs"
group: "Reference"
order: 1378
url: "/docs/reference/api/schemas#agentsdkpatchlogs"
anchor: "agentsdkpatchlogs"
terms: ["agentsdk","patchlogs","schema","describing","patch","logs","object","agent","workspace","control","plane","protocol","source","string","created","level","trace","output","logsourceid","createdat","properties","name","type","required","restrictions","description","false","array"]
hash: "acbcfacdb08560d890b33742522392ad25be61af482b6cb01085d72a29ef58b3"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"log_source_id\": \"string\",\n  \"logs\": [\n    {\n      \"created_at\": \"string\",\n      \"level\": \"trace\",\n      \"output\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/schemas#agentsdkpatchlogs"},{"kind":"code","literal":"log_source_id","chunkId":"reference/api/schemas#agentsdkpatchlogs"},{"kind":"code","literal":"logs","chunkId":"reference/api/schemas#agentsdkpatchlogs"},{"kind":"value","literal":"agentsdk.PatchLogs","chunkId":"reference/api/schemas#agentsdkpatchlogs"},{"kind":"value","literal":"agentsdk.Log","chunkId":"reference/api/schemas#agentsdkpatchlogs"}]
sources: [{"chunkId":"reference/api/schemas#agentsdkpatchlogs","url":"/docs/reference/api/schemas#agentsdkpatchlogs","anchor":"agentsdkpatchlogs"}]
---

Schema describing the patch logs object in the agent SDK (workspace agent to control-plane protocol).
