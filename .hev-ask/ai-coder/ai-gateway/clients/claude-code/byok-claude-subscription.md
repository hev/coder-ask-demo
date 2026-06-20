---
id: "ai-coder/ai-gateway/clients/claude-code#byok-claude-subscription"
title: "Claude Code"
heading: "BYOK (Claude Subscription)"
group: "Run AI Coding Agents in Coder"
order: 848
url: "/docs/ai-coder/ai-gateway/clients/claude-code#byok-claude-subscription"
anchor: "byok-claude-subscription"
terms: ["byok","claude","subscription","explains","running","code","mode","setting","gateway","base","coder","token","while","leaving","auth","unset","prompts","login","export","anthropic","deployment","aibridge","authentication","custom","headers","governance","ensure","uses","instead","anthropicauthtoken","prompt","account"]
hash: "e3960e6871d0efd8b1491247c7ea76d889d3fe04dd7a84f4698eb421d61946e8"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# AI Gateway base URL.\nexport ANTHROPIC_BASE_URL=\"\u003cyour-deployment-url\u003e/api/v2/aibridge/anthropic\"\n\n# Your Coder API token, used for authentication with AI Gateway.\nexport ANTHROPIC_CUSTOM_HEADERS=\"X-Coder-AI-Governance-Token: \u003cyour-coder-api-token\u003e\"\n\n# Ensure no auth token is set so Claude Code uses subscription login instead.\nunset ANTHROPIC_AUTH_TOKEN","chunkId":"ai-coder/ai-gateway/clients/claude-code#byok-claude-subscription"}]
sources: [{"chunkId":"ai-coder/ai-gateway/clients/claude-code#byok-claude-subscription","url":"/docs/ai-coder/ai-gateway/clients/claude-code#byok-claude-subscription","anchor":"byok-claude-subscription"}]
---

Explains running Claude Code in BYOK mode with a Claude subscription by setting the gateway base URL and Coder token while leaving the auth token unset so Claude Code prompts for subscription login.
