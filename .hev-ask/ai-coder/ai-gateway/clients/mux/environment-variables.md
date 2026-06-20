---
id: "ai-coder/ai-gateway/clients/mux#environment-variables"
title: "Mux"
heading: "Environment variables"
group: "Run AI Coding Agents in Coder"
order: 880
url: "/docs/ai-coder/ai-gateway/clients/mux#environment-variables"
anchor: "environment-variables"
terms: ["environment","variables","notes","also","reads","provider","configuration","useful","inside","workspace","treats","fallback","configured","overrides","existing","must","cleared","vars","take","effect","openai","compatible","traffic","codex","export","coder","token","base","https","example","aibridge","anthropic","claude","settings","running","note","already","clear","update"]
hash: "0bbad504d18018d9becb77f697de6371f302faf8358be913910706cb66812885"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# OpenAI-compatible traffic (GPT, Codex, etc.)\nexport OPENAI_API_KEY=\"\u003cyour-coder-api-token\u003e\"\nexport OPENAI_BASE_URL=\"https://coder.example.com/api/v2/aibridge/openai/v1\"\n\n# Anthropic-compatible traffic (Claude, etc.)\nexport ANTHROPIC_API_KEY=\"\u003cyour-coder-api-token\u003e\"\nexport ANTHROPIC_BASE_URL=\"https://coder.example.com/api/v2/aibridge/anthropic\"","chunkId":"ai-coder/ai-gateway/clients/mux#environment-variables"}]
sources: [{"chunkId":"ai-coder/ai-gateway/clients/mux#environment-variables","url":"/docs/ai-coder/ai-gateway/clients/mux#environment-variables","anchor":"environment-variables"}]
---

Notes that Mux also reads provider configuration from environment variables, useful in CI or inside a workspace, but treats them as a fallback that a UI-configured provider overrides, so an existing UI provider must be cleared for env vars to take effect.
