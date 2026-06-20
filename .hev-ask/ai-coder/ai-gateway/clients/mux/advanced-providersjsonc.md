---
id: "ai-coder/ai-gateway/clients/mux#advanced-providersjsonc"
title: "Mux"
heading: "Advanced: providers.jsonc"
group: "Run AI Coding Agents in Coder"
order: 878
url: "/docs/ai-coder/ai-gateway/clients/mux#advanced-providersjsonc"
anchor: "advanced-providersjsonc"
terms: ["advanced","providers","jsonc","describes","file","based","alternative","configuring","setting","provider","coder","token","base","gateway","endpoint","openai","apikey","baseurl","https","example","aibridge","anthropic","prefer","config","edit","references","environment","variables"]
hash: "7a98562bd4abf8147e28e13847667f6a355f1c37fd20aa15c42de3dec335e336"
mode: "agent-primary"
facts: [{"kind":"code","literal":"{\n  \"openai\": {\n    \"apiKey\": \"\u003cyour-coder-api-token\u003e\",\n    \"baseUrl\": \"https://coder.example.com/api/v2/aibridge/openai/v1\"\n  },\n  \"anthropic\": {\n    \"apiKey\": \"\u003cyour-coder-api-token\u003e\",\n    \"baseUrl\": \"https://coder.example.com/api/v2/aibridge/anthropic\"\n  }\n}","chunkId":"ai-coder/ai-gateway/clients/mux#advanced-providersjsonc"},{"kind":"code","literal":"~/.mux/providers.jsonc","chunkId":"ai-coder/ai-gateway/clients/mux#advanced-providersjsonc"},{"kind":"value","literal":"providers.jsonc","chunkId":"ai-coder/ai-gateway/clients/mux#advanced-providersjsonc"},{"kind":"value","literal":"mux.coder.com","chunkId":"ai-coder/ai-gateway/clients/mux#advanced-providersjsonc"}]
sources: [{"chunkId":"ai-coder/ai-gateway/clients/mux#advanced-providersjsonc","url":"/docs/ai-coder/ai-gateway/clients/mux#advanced-providersjsonc","anchor":"advanced-providersjsonc"}]
---

Describes the file-based alternative for configuring Mux providers, setting each provider's key to the Coder token and its base URL to the gateway endpoint.
