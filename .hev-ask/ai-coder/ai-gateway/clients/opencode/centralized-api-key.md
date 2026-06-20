---
id: "ai-coder/ai-gateway/clients/opencode#centralized-api-key"
title: "OpenCode"
heading: "Centralized API Key"
group: "Run AI Coding Agents in Coder"
order: 885
url: "/docs/ai-coder/ai-gateway/clients/opencode#centralized-api-key"
anchor: "centralized-api-key"
terms: ["centralized","covers","setup","opencode","setting","provider","gateway","base","urls","config","supplying","coder","token","auth","file","schema","https","json","anthropic","options","baseurl","example","aibridge","openai","type","local","share","configure","connect","following","configuration","authenticate","replace"]
hash: "3e8551ac98c52d87e450f6690f7307b51d1639a1989cd6694a2e38e506d9e577"
mode: "agent-primary"
facts: [{"kind":"code","literal":"{\n  \"$schema\": \"https://opencode.ai/config.json\",\n  \"provider\": {\n    \"anthropic\": {\n      \"options\": {\n        \"baseURL\": \"https://coder.example.com/api/v2/aibridge/anthropic/v1\"\n      }\n    },\n    \"openai\": {\n      \"options\": {\n        \"baseURL\": \"https://coder.example.com/api/v2/aibridge/openai/v1\"\n      }\n    }\n  }\n}","chunkId":"ai-coder/ai-gateway/clients/opencode#centralized-api-key"},{"kind":"code","literal":"{\n  \"anthropic\": {\n    \"type\": \"api\",\n    \"key\": \"\u003cyour-coder-api-token\u003e\"\n  },\n  \"openai\": {\n    \"type\": \"api\",\n    \"key\": \"\u003cyour-coder-api-token\u003e\"\n  }\n}","chunkId":"ai-coder/ai-gateway/clients/opencode#centralized-api-key"},{"kind":"code","literal":"~/.config/opencode/opencode.json","chunkId":"ai-coder/ai-gateway/clients/opencode#centralized-api-key"},{"kind":"code","literal":"\u003cyour-coder-api-token\u003e","chunkId":"ai-coder/ai-gateway/clients/opencode#centralized-api-key"},{"kind":"code","literal":"~/.local/share/opencode/auth.json","chunkId":"ai-coder/ai-gateway/clients/opencode#centralized-api-key"},{"kind":"value","literal":"e.g","chunkId":"ai-coder/ai-gateway/clients/opencode#centralized-api-key"}]
sources: [{"chunkId":"ai-coder/ai-gateway/clients/opencode#centralized-api-key","url":"/docs/ai-coder/ai-gateway/clients/opencode#centralized-api-key","anchor":"centralized-api-key"}]
---

Covers centralized-key setup for OpenCode by setting per-provider gateway base URLs in the config and supplying the Coder API token in the auth file.
