---
id: "admin/setup/data-retention#how-retention-works"
title: "Data Retention"
heading: "How Retention Works"
group: "Administration"
order: 384
url: "/docs/admin/setup/data-retention#how-retention-works"
anchor: "how-retention-works"
terms: ["retention","works","describes","background","purge","process","periodically","deletes","records","batches","logs","deletion","counts","explains","zero","duration","disables","details","special","behavior","keys","only","expired","kept","briefly","better","errors","workspace","agent","based","last","connection","latest","build","always","retained","expires","coder","runs","approximately"]
hash: "3b933cca7fb7838b3aff8476da1245978430d6bd9458594260aa6056c703343f"
mode: "agent-primary"
facts: [{"kind":"code","literal":"expires_at","chunkId":"admin/setup/data-retention#how-retention-works"},{"kind":"code","literal":"--api-keys-retention=7d","chunkId":"admin/setup/data-retention#how-retention-works"},{"kind":"code","literal":"--workspace-agent-logs-retention=7d","chunkId":"admin/setup/data-retention#how-retention-works"}]
sources: [{"chunkId":"admin/setup/data-retention#how-retention-works","url":"/docs/admin/setup/data-retention#how-retention-works","anchor":"how-retention-works"}]
---

Describes the background purge process that periodically deletes old records in batches and logs deletion counts. Explains that a zero duration disables retention, and details special behavior for API keys (only expired keys, kept briefly for better errors) and workspace agent logs (based on last agent connection, with latest-build logs always retained).
