---
id: "ai-coder/ai-gateway/providers#monitoring-and-reloads"
title: "Provider Configuration"
heading: "Monitoring and reloads"
group: "Run AI Coding Agents in Coder"
order: 905
url: "/docs/ai-coder/ai-gateway/providers#monitoring-and-reloads"
anchor: "monitoring-and-reloads"
terms: ["monitoring","reloads","notes","provider","configuration","changes","take","effect","automatically","without","restarting","control","plane","reload","attempt","success","timestamps","exposed","prometheus","metrics","mirrored","external","proxy","growing","between","means","failing","apply","alert","rather","single","failure","coderd","coder","aibridged","providers","last","timestamp","seconds","aibridgeproxyd"]
hash: "b05a885d7400d44f8e7049ff5be568eb10abc019ac41cda96ca02f02313501fc"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coderd","chunkId":"ai-coder/ai-gateway/providers#monitoring-and-reloads"},{"kind":"code","literal":"coder_aibridged_providers_last_reload_timestamp_seconds","chunkId":"ai-coder/ai-gateway/providers#monitoring-and-reloads"},{"kind":"code","literal":"coder_aibridged_providers_last_reload_success_timestamp_seconds","chunkId":"ai-coder/ai-gateway/providers#monitoring-and-reloads"},{"kind":"code","literal":"coder_aibridgeproxyd_","chunkId":"ai-coder/ai-gateway/providers#monitoring-and-reloads"}]
sources: [{"chunkId":"ai-coder/ai-gateway/providers#monitoring-and-reloads","url":"/docs/ai-coder/ai-gateway/providers#monitoring-and-reloads","anchor":"monitoring-and-reloads"}]
---

Notes that provider configuration changes take effect automatically without restarting the control plane, with reload-attempt and reload-success timestamps exposed as Prometheus metrics (and mirrored by the external proxy). A growing gap between attempt and success means reloads are failing to apply, so alert on that gap rather than a single failure.
