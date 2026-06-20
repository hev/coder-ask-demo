---
id: "ai-coder/ai-gateway/clients/codex#pre-configuring-in-templates"
title: "Codex"
heading: "Pre-configuring in Templates"
group: "Run AI Coding Agents in Coder"
order: 861
url: "/docs/ai-coder/ai-gateway/clients/codex#pre-configuring-in-templates"
anchor: "pre-configuring-in-templates"
terms: ["configuring","templates","notes","within","coder","workspace","codex","registry","module","configure","routing","through","gateway","source","labs","version","agent","main","workdir","path","project","directory","enable","true","developers","openai","agentid","coderagent","enableaigateway","references","configuration"]
hash: "23f572252532fe4a7365633f2c5d5f6c818a4a67c7fb5548dab5550656593847"
mode: "agent-primary"
facts: [{"kind":"code","literal":"module \"codex\" {\n  source            = \"registry.coder.com/coder-labs/codex/coder\"\n  version           = \"~\u003e 4.1\"\n  agent_id          = coder_agent.main.id\n  workdir           = \"/path/to/project\"  # Set to your project directory\n  enable_ai_gateway = true\n}","chunkId":"ai-coder/ai-gateway/clients/codex#pre-configuring-in-templates"},{"kind":"value","literal":"registry.coder.com","chunkId":"ai-coder/ai-gateway/clients/codex#pre-configuring-in-templates"},{"kind":"value","literal":"developers.openai.com","chunkId":"ai-coder/ai-gateway/clients/codex#pre-configuring-in-templates"}]
sources: [{"chunkId":"ai-coder/ai-gateway/clients/codex#pre-configuring-in-templates","url":"/docs/ai-coder/ai-gateway/clients/codex#pre-configuring-in-templates","anchor":"pre-configuring-in-templates"}]
---

Notes that within a Coder workspace the Codex CLI registry module can be used to pre-configure routing through AI Gateway.
