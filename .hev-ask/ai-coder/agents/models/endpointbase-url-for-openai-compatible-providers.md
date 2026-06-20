---
id: "ai-coder/agents/models#endpointbase-url-for-openai-compatible-providers"
title: "Models"
heading: "Endpoint/base URL for OpenAI-compatible providers"
group: "Run AI Coding Agents in Coder"
order: 742
url: "/docs/ai-coder/agents/models#endpointbase-url-for-openai-compatible-providers"
anchor: "endpointbase-url-for-openai-compatible-providers"
terms: ["endpoint","base","openai","compatible","providers","describes","shaped","provider","types","require","upstream","prefix","because","coder","appends","request","suffixes","warns","point","gateway","route","lists","example","urls","several","advises","confirming","exact","value","documentation","https","host","aibridge","chat","completions","responses","models","resource","name","azure"]
hash: "55df37b0850497fb6a4a1865a7a087859d611f6fc7005eea9f78f02ccf546bf1"
mode: "agent-primary"
facts: [{"kind":"code","literal":"https://\u003ccoder-host\u003e/api/v2/aibridge/openai/v1","chunkId":"ai-coder/agents/models#endpointbase-url-for-openai-compatible-providers"},{"kind":"code","literal":"/chat/completions","chunkId":"ai-coder/agents/models#endpointbase-url-for-openai-compatible-providers"},{"kind":"code","literal":"/responses","chunkId":"ai-coder/agents/models#endpointbase-url-for-openai-compatible-providers"},{"kind":"code","literal":"/models","chunkId":"ai-coder/agents/models#endpointbase-url-for-openai-compatible-providers"},{"kind":"code","literal":"https://api.openai.com/v1/","chunkId":"ai-coder/agents/models#endpointbase-url-for-openai-compatible-providers"},{"kind":"code","literal":"https://\u003cresource-name\u003e.openai.azure.com/openai/v1","chunkId":"ai-coder/agents/models#endpointbase-url-for-openai-compatible-providers"},{"kind":"code","literal":"https://generativelanguage.googleapis.com/v1beta/openai/","chunkId":"ai-coder/agents/models#endpointbase-url-for-openai-compatible-providers"},{"kind":"code","literal":"https://openrouter.ai/api/v1","chunkId":"ai-coder/agents/models#endpointbase-url-for-openai-compatible-providers"},{"kind":"code","literal":"https://ai-gateway.vercel.sh/v1","chunkId":"ai-coder/agents/models#endpointbase-url-for-openai-compatible-providers"},{"kind":"code","literal":"https://provider.example.com/v1","chunkId":"ai-coder/agents/models#endpointbase-url-for-openai-compatible-providers"}]
sources: [{"chunkId":"ai-coder/agents/models#endpointbase-url-for-openai-compatible-providers","url":"/docs/ai-coder/agents/models#endpointbase-url-for-openai-compatible-providers","anchor":"endpointbase-url-for-openai-compatible-providers"}]
---

Describes how to set the endpoint or base URL for OpenAI-shaped provider types, which require the upstream OpenAI-compatible prefix because Coder appends request suffixes. Warns not to point it at Coder's own AI Gateway route, lists example base URLs for several provider types, and advises confirming the exact value in the upstream documentation.
