---
id: "ai-coder/ai-gateway/clients/opencode#byok-personal-api-key"
title: "OpenCode"
heading: "BYOK (Personal API Key)"
group: "Run AI Coding Agents in Coder"
order: 884
url: "/docs/ai-coder/ai-gateway/clients/opencode#byok-personal-api-key"
anchor: "byok-personal-api-key"
terms: ["byok","personal","describes","opencode","setting","provider","gateway","base","urls","header","carrying","coder","token","config","file","placing","keys","separate","auth","anthropic","type","openai","json","governance","local","share","following","including","schema","https","options","baseurl","example","aibridge","headers","references","documentation"]
hash: "e644b943ed6d06e08959748ae66cf39cc51715f1efe696ae1d503cc039df4715"
mode: "agent-primary"
facts: [{"kind":"code","literal":"{\n  \"anthropic\": {\n    \"type\": \"api\",\n    \"key\": \"\u003cyour-anthropic-api-key\u003e\"\n  },\n  \"openai\": {\n    \"type\": \"api\",\n    \"key\": \"\u003cyour-openai-api-key\u003e\"\n  }\n}","chunkId":"ai-coder/ai-gateway/clients/opencode#byok-personal-api-key"},{"kind":"code","literal":"~/.config/opencode/opencode.json","chunkId":"ai-coder/ai-gateway/clients/opencode#byok-personal-api-key"},{"kind":"code","literal":"X-Coder-AI-Governance-Token","chunkId":"ai-coder/ai-gateway/clients/opencode#byok-personal-api-key"},{"kind":"code","literal":"~/.local/share/opencode/auth.json","chunkId":"ai-coder/ai-gateway/clients/opencode#byok-personal-api-key"},{"kind":"value","literal":"opencode.ai","chunkId":"ai-coder/ai-gateway/clients/opencode#byok-personal-api-key"}]
sources: [{"chunkId":"ai-coder/ai-gateway/clients/opencode#byok-personal-api-key","url":"/docs/ai-coder/ai-gateway/clients/opencode#byok-personal-api-key","anchor":"byok-personal-api-key"}]
---

Describes BYOK for OpenCode by setting per-provider gateway base URLs and a header carrying the Coder token in the config file, and placing personal API keys in the separate auth file.
