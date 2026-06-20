---
id: "ai-coder/ai-gateway/setup#configure-providers"
title: "Setup"
heading: "Configure Providers"
group: "Run AI Coding Agents in Coder"
order: 915
url: "/docs/ai-coder/ai-gateway/setup#configure-providers"
anchor: "configure-providers"
terms: ["configure","providers","explains","configuring","least","deployment","scoped","provider","before","exposing","gateway","added","dashboard","changes","taking","effect","without","restarting","control","plane","needs","unique","lowercase","hyphenated","name","upstream","endpoint","credentials","gets","route","later","opened","rotate","change","disable","coderd","aibridge","anthropic","corp","azure"]
hash: "6cef114c00f0100c7295eaf3d39404ca2cc4a9e3dd84b7a1a78f07adc4daeffd"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coderd","chunkId":"ai-coder/ai-gateway/setup#configure-providers"},{"kind":"code","literal":"/api/v2/aibridge/\u003cprovider-name\u003e/","chunkId":"ai-coder/ai-gateway/setup#configure-providers"},{"kind":"code","literal":"anthropic-corp","chunkId":"ai-coder/ai-gateway/setup#configure-providers"},{"kind":"code","literal":"azure-openai","chunkId":"ai-coder/ai-gateway/setup#configure-providers"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"ai-coder/ai-gateway/setup#configure-providers"},{"kind":"value","literal":"v2.34.3","chunkId":"ai-coder/ai-gateway/setup#configure-providers"},{"kind":"value","literal":"providers-list.png","chunkId":"ai-coder/ai-gateway/setup#configure-providers"},{"kind":"value","literal":"provider-add-anthropic.png","chunkId":"ai-coder/ai-gateway/setup#configure-providers"},{"kind":"value","literal":"provider-edit-anthropic.png","chunkId":"ai-coder/ai-gateway/setup#configure-providers"}]
sources: [{"chunkId":"ai-coder/ai-gateway/setup#configure-providers","url":"/docs/ai-coder/ai-gateway/setup#configure-providers","anchor":"configure-providers"}]
---

Explains configuring at least one deployment-scoped provider before exposing AI Gateway, added from the dashboard or the AI Providers API with changes taking effect without restarting the control plane. Each provider needs a unique lowercase hyphenated name, an upstream endpoint, and credentials, gets its own gateway route, and can later be opened to rotate credentials, change the endpoint, or disable it.
