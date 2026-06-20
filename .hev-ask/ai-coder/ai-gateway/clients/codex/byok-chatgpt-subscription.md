---
id: "ai-coder/ai-gateway/clients/codex#byok-chatgpt-subscription"
title: "Codex"
heading: "BYOK (ChatGPT Subscription)"
group: "Run AI Coding Agents in Coder"
order: 858
url: "/docs/ai-coder/ai-gateway/clients/codex#byok-chatgpt-subscription"
anchor: "byok-chatgpt-subscription"
terms: ["byok","chatgpt","subscription","describes","codex","defining","custom","model","provider","config","routes","through","specific","gateway","path","carries","coder","token","header","while","leaving","openai","unset","prompts","login","aibridge","providers","name","bridge","base","deployment","wire","responses","requires","auth","true","http","headers","governance","authentication"]
hash: "d14761e29c710ee2b4bd6f22e27f21042bcece488501fafed2e0b3deeb95aaec"
mode: "agent-primary"
facts: [{"kind":"code","literal":"model_provider = \"aibridge\"\n\n[model_providers.aibridge]\nname = \"AI Bridge\"\nbase_url = \"\u003cyour-deployment-url\u003e/api/v2/aibridge/chatgpt/v1\"\nwire_api = \"responses\"\nrequires_openai_auth = true\nenv_http_headers = { \"X-Coder-AI-Governance-Token\" = \"CODER_API_TOKEN\" }","chunkId":"ai-coder/ai-gateway/clients/codex#byok-chatgpt-subscription"},{"kind":"code","literal":"# Your Coder API token, used for authentication with AI Gateway.\nexport CODER_API_TOKEN=\"\u003cyour-coder-api-token\u003e\"\n\n# Ensure no OpenAI API key is set so Codex uses ChatGPT login instead.\nunset OPENAI_API_KEY","chunkId":"ai-coder/ai-gateway/clients/codex#byok-chatgpt-subscription"},{"kind":"code","literal":"~/.codex/config.toml","chunkId":"ai-coder/ai-gateway/clients/codex#byok-chatgpt-subscription"},{"kind":"code","literal":"base_url","chunkId":"ai-coder/ai-gateway/clients/codex#byok-chatgpt-subscription"},{"kind":"code","literal":"/aibridge/chatgpt/v1","chunkId":"ai-coder/ai-gateway/clients/codex#byok-chatgpt-subscription"},{"kind":"code","literal":"/aibridge/openai/v1","chunkId":"ai-coder/ai-gateway/clients/codex#byok-chatgpt-subscription"},{"kind":"code","literal":"OPENAI_API_KEY","chunkId":"ai-coder/ai-gateway/clients/codex#byok-chatgpt-subscription"},{"kind":"value","literal":"e.g","chunkId":"ai-coder/ai-gateway/clients/codex#byok-chatgpt-subscription"}]
sources: [{"chunkId":"ai-coder/ai-gateway/clients/codex#byok-chatgpt-subscription","url":"/docs/ai-coder/ai-gateway/clients/codex#byok-chatgpt-subscription","anchor":"byok-chatgpt-subscription"}]
---

Describes BYOK for Codex with a ChatGPT subscription, defining a custom model provider in the Codex config that routes through the ChatGPT-specific gateway path and carries the Coder token in a header, while leaving the OpenAI key unset so Codex prompts for ChatGPT login.
