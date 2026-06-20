---
id: "ai-coder/ai-gateway/ai-gateway-proxy/setup"
title: "Setup"
heading: null
group: "Run AI Coding Agents in Coder"
order: 817
url: "/docs/ai-coder/ai-gateway/ai-gateway-proxy/setup"
anchor: null
terms: ["explains","gateway","proxy","runs","process","inside","coder","control","plane","needing","separate","compute","prerequisites","enabled","enabling","configured","certificate","mitm","interception","clients","trust","coderd","aibridgeproxyd","configure","requiring","deploy","scale","once","memory","intercepts","traffic","supported","providers","forwarding","required","must","requires","governance","setup","further"]
hash: "177380d16143d759d0aa98e99080188f162509e47a0fe4e1d0f7674f28591350"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coderd","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup"},{"kind":"code","literal":"aibridgeproxyd","chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup"}]
sources: [{"chunkId":"ai-coder/ai-gateway/ai-gateway-proxy/setup","url":"/docs/ai-coder/ai-gateway/ai-gateway-proxy/setup","anchor":null}]
---

Explains that AI Gateway Proxy runs in-process inside the Coder control plane, needing no separate compute. Prerequisites are an enabled AI Gateway, enabling the proxy, a configured CA certificate for MITM interception, and clients set to use the proxy and trust the CA.
