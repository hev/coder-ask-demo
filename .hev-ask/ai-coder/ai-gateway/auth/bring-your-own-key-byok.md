---
id: "ai-coder/ai-gateway/auth#bring-your-own-key-byok"
title: "Authentication"
heading: "Bring Your Own Key (BYOK)"
group: "Run AI Coding Agents in Coder"
order: 835
url: "/docs/ai-coder/ai-gateway/auth#bring-your-own-key-byok"
anchor: "bring-your-own-key-byok"
terms: ["bring","byok","describes","mode","users","supply","their","provider","subscription","while","gateway","still","provides","observability","governance","requiring","both","coder","token","user","credential","centralized","keys","coexist","taking","precedence","failover","skipped","present","agents","same","global","setting","administrators","disable","such","requests","rejected","server","allow"]
hash: "1aa69ea8e1beaedd5b6b022c3a03728adc6cb0e0a73a720d73d24f20024be733"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder server --ai-gateway-allow-byok=false","chunkId":"ai-coder/ai-gateway/auth#bring-your-own-key-byok"},{"kind":"code","literal":"--ai-gateway-allow-byok=false","chunkId":"ai-coder/ai-gateway/auth#bring-your-own-key-byok"},{"kind":"code","literal":"CODER_AI_GATEWAY_ALLOW_BYOK=false","chunkId":"ai-coder/ai-gateway/auth#bring-your-own-key-byok"},{"kind":"code","literal":"403 Forbidden","chunkId":"ai-coder/ai-gateway/auth#bring-your-own-key-byok"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"ai-coder/ai-gateway/auth#bring-your-own-key-byok"},{"kind":"value","literal":"v2.34.3","chunkId":"ai-coder/ai-gateway/auth#bring-your-own-key-byok"}]
sources: [{"chunkId":"ai-coder/ai-gateway/auth#bring-your-own-key-byok","url":"/docs/ai-coder/ai-gateway/auth#bring-your-own-key-byok","anchor":"bring-your-own-key-byok"}]
---

Describes BYOK mode, in which users supply their own provider key or subscription while AI Gateway still provides observability and governance, requiring both a Coder token and the user's own LLM credential. BYOK and centralized keys can coexist with the user credential taking precedence, key failover is skipped when a BYOK credential is present, Coder Agents use the same global BYOK setting, and administrators can disable BYOK so such requests are rejected.
