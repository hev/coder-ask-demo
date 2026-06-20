---
id: "ai-coder/ai-gateway/providers#provider-lifecycle"
title: "Provider Configuration"
heading: "Provider lifecycle"
group: "Run AI Coding Agents in Coder"
order: 906
url: "/docs/ai-coder/ai-gateway/providers#provider-lifecycle"
anchor: "provider-lifecycle"
terms: ["provider","lifecycle","describes","explicit","status","surfaced","metrics","enabled","providers","proxy","requests","upstream","disabled","reject","retryable","error","errored","config","missing","credentials","fail","disabling","preserves","historical","data","enabling","restores","service","info","every","carries","through","providerinfo","metric","meaning","effect","configuration","valid","serving","traffic"]
hash: "23eda15a02aa248ee6cbea9752877265251da371dbfe645f13976f3d8533ab98"
mode: "agent-primary"
facts: [{"kind":"code","literal":"provider_info","chunkId":"ai-coder/ai-gateway/providers#provider-lifecycle"},{"kind":"code","literal":"enabled","chunkId":"ai-coder/ai-gateway/providers#provider-lifecycle"},{"kind":"code","literal":"disabled","chunkId":"ai-coder/ai-gateway/providers#provider-lifecycle"},{"kind":"code","literal":"error","chunkId":"ai-coder/ai-gateway/providers#provider-lifecycle"}]
sources: [{"chunkId":"ai-coder/ai-gateway/providers#provider-lifecycle","url":"/docs/ai-coder/ai-gateway/providers#provider-lifecycle","anchor":"provider-lifecycle"}]
---

Describes a provider's explicit status, surfaced in metrics and the API: enabled providers proxy requests upstream, disabled providers reject requests with a non-retryable error, and errored providers (bad config or missing credentials) fail with the error surfaced in metrics. Disabling preserves the provider, its credentials, and historical data, and re-enabling restores service.
