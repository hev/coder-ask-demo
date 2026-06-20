---
id: "ai-coder/ai-gateway/clients/codex#centralized-api-key"
title: "Codex"
heading: "Centralized API Key"
group: "Run AI Coding Agents in Coder"
order: 860
url: "/docs/ai-coder/ai-gateway/clients/codex#centralized-api-key"
anchor: "centralized-api-key"
terms: ["centralized","describes","setup","codex","defining","custom","model","provider","config","points","gateway","reads","openai","environment","variable","coder","token","supplied","authentication","aibridge","providers","name","bridge","base","deployment","wire","responses","export","toml","configure","following","configuration","options","file","modelprovider","modelproviders","baseurl","envkey","openaiapikey","wireapi"]
hash: "8d16648347e88d0604d2f135ee4a5c78aa73e5488f03d75e814ab2e87f52ff15"
mode: "agent-primary"
facts: [{"kind":"code","literal":"model_provider = \"aibridge\"\n\n[model_providers.aibridge]\nname = \"AI Bridge\"\nbase_url = \"\u003cyour-deployment-url\u003e/api/v2/aibridge/openai/v1\"\nenv_key = \"OPENAI_API_KEY\"\nwire_api = \"responses\"","chunkId":"ai-coder/ai-gateway/clients/codex#centralized-api-key"},{"kind":"code","literal":"export OPENAI_API_KEY=\"\u003cyour-coder-api-token\u003e\"","chunkId":"ai-coder/ai-gateway/clients/codex#centralized-api-key"},{"kind":"code","literal":"~/.codex/config.toml","chunkId":"ai-coder/ai-gateway/clients/codex#centralized-api-key"},{"kind":"code","literal":"aibridge","chunkId":"ai-coder/ai-gateway/clients/codex#centralized-api-key"},{"kind":"value","literal":"e.g","chunkId":"ai-coder/ai-gateway/clients/codex#centralized-api-key"}]
sources: [{"chunkId":"ai-coder/ai-gateway/clients/codex#centralized-api-key","url":"/docs/ai-coder/ai-gateway/clients/codex#centralized-api-key","anchor":"centralized-api-key"}]
---

Describes centralized-key setup for Codex, defining a custom model provider in the config that points at the gateway and reads the OpenAI key environment variable, with the Coder token supplied for gateway authentication.
