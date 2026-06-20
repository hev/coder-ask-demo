---
id: "admin/setup/data-retention#best-practices"
title: "Data Retention"
heading: "Best Practices"
group: "Administration"
order: 382
url: "/docs/admin/setup/data-retention#best-practices"
anchor: "best-practices"
terms: ["best","practices","recommends","starting","retention","configuration","discusses","compliance","considerations","summarizing","typical","audit","requirements","common","frameworks","suggests","shorter","logs","preserved","external","aggregation","system","vacuum","afterward","reclaim","disk","space","365d","connection","keys","workspace","agent","gateway","recommended","most","deployments","recommend","auditlogs","connectionlogs","apikeys"]
hash: "ebb57c67d0006527237c7936365bcc946fe4ce2d0c5044e2d96f069d02c12cbc"
mode: "agent-primary"
facts: [{"kind":"code","literal":"retention:\n  audit_logs: 365d\n  connection_logs: 90d\n  api_keys: 7d\n  workspace_agent_logs: 7d\n\nai_gateway:\n  retention: 60d","chunkId":"admin/setup/data-retention#best-practices"},{"kind":"code","literal":"VACUUM","chunkId":"admin/setup/data-retention#best-practices"}]
sources: [{"chunkId":"admin/setup/data-retention#best-practices","url":"/docs/admin/setup/data-retention#best-practices","anchor":"best-practices"}]
---

Recommends a starting retention configuration and discusses compliance considerations, summarizing typical audit-log retention requirements for common frameworks. Suggests shorter retention when logs are preserved in an external aggregation system, and recommends a vacuum afterward to reclaim disk space.
