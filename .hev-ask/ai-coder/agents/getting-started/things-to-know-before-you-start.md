---
id: "ai-coder/agents/getting-started#things-to-know-before-you-start"
title: "Getting Started"
heading: "Things to know before you start"
group: "Run AI Coding Agents in Coder"
order: 739
url: "/docs/ai-coder/agents/getting-started#things-to-know-before-you-start"
anchor: "things-to-know-before-you-start"
terms: ["things","know","before","start","collects","operational","guidance","rollout","plan","changes","between","beta","releases","https","browser","push","notifications","work","deployment","wide","system","prompt","conventions","understand","control","plane","security","model","workspaces","keep","default","network","access","unless","restricted","token","costs","pilot","small","group"]
hash: "b0fa5d573a1abba66999c2b539d7c3ff5783515c27599d1bc17f4658cfee23f7"
mode: "agent-primary"
facts: [{"kind":"code","literal":"curl -X POST https://coder.example.com/api/experimental/chats \\\n  -H \"Coder-Session-Token: $CODER_SESSION_TOKEN\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\n    \"content\": [\n      {\"type\": \"text\", \"text\": \"Fix the failing tests in the auth service\"}\n    ]\n  }'","chunkId":"ai-coder/agents/getting-started#things-to-know-before-you-start"},{"kind":"code","literal":"GET /api/experimental/chats/{chat}/stream","chunkId":"ai-coder/agents/getting-started#things-to-know-before-you-start"},{"kind":"code","literal":"https://","chunkId":"ai-coder/agents/getting-started#things-to-know-before-you-start"},{"kind":"code","literal":"PUT /api/experimental/chats/config/system-prompt","chunkId":"ai-coder/agents/getting-started#things-to-know-before-you-start"},{"kind":"code","literal":"AGENTS.md","chunkId":"ai-coder/agents/getting-started#things-to-know-before-you-start"},{"kind":"code","literal":"~/.coder/AGENTS.md","chunkId":"ai-coder/agents/getting-started#things-to-know-before-you-start"},{"kind":"value","literal":"developer.mozilla.org","chunkId":"ai-coder/agents/getting-started#things-to-know-before-you-start"}]
sources: [{"chunkId":"ai-coder/agents/getting-started#things-to-know-before-you-start","url":"/docs/ai-coder/agents/getting-started#things-to-know-before-you-start","anchor":"things-to-know-before-you-start"}]
---

Collects operational guidance before rollout: plan for changes between Beta releases, use HTTPS so browser push notifications work, set a deployment-wide system prompt for conventions, understand the control-plane security model and that workspaces keep default network access unless restricted, plan for LLM token costs, pilot with a small group, use the API for automation, and add persistent per-workspace context with an AGENTS.md file and prebuilt workspaces for faster startup.
