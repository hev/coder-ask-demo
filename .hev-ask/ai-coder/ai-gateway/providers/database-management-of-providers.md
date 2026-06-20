---
id: "ai-coder/ai-gateway/providers#database-management-of-providers"
title: "Provider Configuration"
heading: "Database management of providers"
group: "Run AI Coding Agents in Coder"
order: 902
url: "/docs/ai-coder/ai-gateway/providers#database-management-of-providers"
anchor: "database-management-of-providers"
terms: ["database","management","providers","notes","provider","environment","variables","flags","deprecated","favor","stored","configuration","startup","only","seed","once","after","seeding","effect","changing","causes","fail","prevent","ineffective","edits","edited","removed","dashboard","recreated","restart","coder","gateway","openai","anthropic","aibridge","https","host","settings","note","since"]
hash: "e19622d5319a8b0061de57dfde1bb58cf561e4849e533cad9371d76343676a81"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_AI_GATEWAY_PROVIDER_\u003cN\u003e_*","chunkId":"ai-coder/ai-gateway/providers#database-management-of-providers"},{"kind":"code","literal":"CODER_AI_GATEWAY_OPENAI_*","chunkId":"ai-coder/ai-gateway/providers#database-management-of-providers"},{"kind":"code","literal":"CODER_AI_GATEWAY_ANTHROPIC_*","chunkId":"ai-coder/ai-gateway/providers#database-management-of-providers"},{"kind":"code","literal":"--aibridge/ai-gateway-*","chunkId":"ai-coder/ai-gateway/providers#database-management-of-providers"},{"kind":"code","literal":"https://\u003cyour-coder-host\u003e/ai/settings","chunkId":"ai-coder/ai-gateway/providers#database-management-of-providers"},{"kind":"value","literal":"v2.34","chunkId":"ai-coder/ai-gateway/providers#database-management-of-providers"}]
sources: [{"chunkId":"ai-coder/ai-gateway/providers#database-management-of-providers","url":"/docs/ai-coder/ai-gateway/providers#database-management-of-providers","anchor":"database-management-of-providers"}]
---

Notes that provider environment variables and flags are deprecated in favor of database-stored configuration, with any startup environment variables used only to seed the database once. After seeding, the variables have no effect, changing them causes startup to fail to prevent ineffective edits, and providers edited or removed via the dashboard or API are not recreated from the environment on restart.
