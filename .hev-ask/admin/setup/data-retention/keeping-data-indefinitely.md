---
id: "admin/setup/data-retention#keeping-data-indefinitely"
title: "Data Retention"
heading: "Keeping Data Indefinitely"
group: "Administration"
order: 385
url: "/docs/admin/setup/data-retention#keeping-data-indefinitely"
anchor: "keeping-data-indefinitely"
terms: ["keeping","data","indefinitely","explains","setting","retention","value","zero","keeps","type","example","audit","logs","keep","forever","connection","keys","expired","workspace","agent","gateway","records","auditlogs","connectionlogs","apikeys","workspaceagentlogs","aigateway"]
hash: "6146a2a12b04e26989780988914925e7c2ab76e36404f592edfe66c5aab547bc"
mode: "agent-primary"
facts: [{"kind":"code","literal":"retention:\n  audit_logs: 0s           # Keep audit logs forever\n  connection_logs: 0s      # Keep connection logs forever\n  api_keys: 0s             # Keep expired API keys forever\n  workspace_agent_logs: 0s # Keep workspace agent logs forever\n\nai_gateway:\n  retention: 0s            # Keep AI Gateway records forever","chunkId":"admin/setup/data-retention#keeping-data-indefinitely"}]
sources: [{"chunkId":"admin/setup/data-retention#keeping-data-indefinitely","url":"/docs/admin/setup/data-retention#keeping-data-indefinitely","anchor":"keeping-data-indefinitely"}]
---

Explains that setting any retention value to zero keeps that data type indefinitely, with a per-type example.
