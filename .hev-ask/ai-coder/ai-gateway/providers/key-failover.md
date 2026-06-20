---
id: "ai-coder/ai-gateway/providers#key-failover"
title: "Provider Configuration"
heading: "Key failover"
group: "Run AI Coding Agents in Coder"
order: 904
url: "/docs/ai-coder/ai-gateway/providers#key-failover"
anchor: "key-failover"
terms: ["failover","explains","configuring","multiple","centralized","keys","provider","gateway","automatically","retries","next","rate","limited","fails","authentication","transparently","clients","support","openai","anthropic","bedrock","copilot","limit","warns","failures","permanently","disable","until","reload","restart","describes","responses","returned","exhausted","unauthorized","forbidden","many","requests","retry","after"]
hash: "4bd36154c2d5ace0b11852cab2a23eb5250df0501495fe68f4d0318dc2657715"
mode: "agent-primary"
facts: [{"kind":"code","literal":"401 Unauthorized","chunkId":"ai-coder/ai-gateway/providers#key-failover"},{"kind":"code","literal":"403 Forbidden","chunkId":"ai-coder/ai-gateway/providers#key-failover"},{"kind":"code","literal":"429 Too Many Requests","chunkId":"ai-coder/ai-gateway/providers#key-failover"},{"kind":"code","literal":"Retry-After","chunkId":"ai-coder/ai-gateway/providers#key-failover"},{"kind":"code","literal":"502 Bad Gateway","chunkId":"ai-coder/ai-gateway/providers#key-failover"}]
sources: [{"chunkId":"ai-coder/ai-gateway/providers#key-failover","url":"/docs/ai-coder/ai-gateway/providers#key-failover","anchor":"key-failover"}]
---

Explains configuring multiple centralized API keys per provider so AI Gateway automatically retries with the next key when one is rate-limited or fails authentication, transparently to clients, with support for OpenAI and Anthropic but not Bedrock or Copilot and a per-provider key limit. It warns that authentication failures permanently disable a key until reload or restart, and describes the responses returned when all keys are exhausted.
