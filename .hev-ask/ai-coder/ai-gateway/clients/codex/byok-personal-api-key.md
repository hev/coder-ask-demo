---
id: "ai-coder/ai-gateway/clients/codex#byok-personal-api-key"
title: "Codex"
heading: "BYOK (Personal API Key)"
group: "Run AI Coding Agents in Coder"
order: 859
url: "/docs/ai-coder/ai-gateway/clients/codex#byok-personal-api-key"
anchor: "byok-personal-api-key"
terms: ["byok","personal","covers","codex","openai","defining","custom","model","provider","pointed","gateway","coder","token","header","setting","both","forwarded","upstream","aibridge","providers","name","bridge","base","deployment","wire","responses","requires","auth","true","http","headers","governance","export","authentication","config","toml","following","configuration","file","modelprovider"]
hash: "8af0393b82e8437e83a4a94448ec10bdeb8196fba4aa7127831dbd2bc4f9dda7"
mode: "agent-primary"
facts: [{"kind":"code","literal":"model_provider = \"aibridge\"\n\n[model_providers.aibridge]\nname = \"AI Bridge\"\nbase_url = \"\u003cyour-deployment-url\u003e/api/v2/aibridge/openai/v1\"\nwire_api = \"responses\"\nrequires_openai_auth = true\nenv_http_headers = { \"X-Coder-AI-Governance-Token\" = \"CODER_API_TOKEN\" }","chunkId":"ai-coder/ai-gateway/clients/codex#byok-personal-api-key"},{"kind":"code","literal":"# Your personal OpenAI API key, forwarded to OpenAI.\nexport OPENAI_API_KEY=\"\u003cyour-openai-api-key\u003e\"\n\n# Your Coder API token, used for authentication with AI Gateway.\nexport CODER_API_TOKEN=\"\u003cyour-coder-api-token\u003e\"","chunkId":"ai-coder/ai-gateway/clients/codex#byok-personal-api-key"},{"kind":"code","literal":"~/.codex/config.toml","chunkId":"ai-coder/ai-gateway/clients/codex#byok-personal-api-key"},{"kind":"value","literal":"e.g","chunkId":"ai-coder/ai-gateway/clients/codex#byok-personal-api-key"}]
sources: [{"chunkId":"ai-coder/ai-gateway/clients/codex#byok-personal-api-key","url":"/docs/ai-coder/ai-gateway/clients/codex#byok-personal-api-key","anchor":"byok-personal-api-key"}]
---

Covers BYOK for Codex with a personal OpenAI key, defining a custom model provider pointed at the gateway with the Coder token in a header and setting both the personal key (forwarded upstream) and the Coder token.
