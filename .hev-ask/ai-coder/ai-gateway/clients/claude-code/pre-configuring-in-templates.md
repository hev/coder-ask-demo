---
id: "ai-coder/ai-gateway/clients/claude-code#pre-configuring-in-templates"
title: "Claude Code"
heading: "Pre-configuring in Templates"
group: "Run AI Coding Agents in Coder"
order: 851
url: "/docs/ai-coder/ai-gateway/clients/claude-code#pre-configuring-in-templates"
anchor: "pre-configuring-in-templates"
terms: ["configuring","templates","explains","template","administrators","configure","claude","code","registry","module","inject","session","token","gateway","base","seamless","experience","wire","coder","tasks","agent","runs","automatically","routes","through","source","version","main","workdir","path","project","directory","enable","true","admins","user","workspace","environment","agentid","coderagent"]
hash: "b899b53910f99bfc362a711b05d0bf2fabf33bd6dcd86a05eeb998f67609035b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"module \"claude-code\" {\n  source            = \"registry.coder.com/coder/claude-code/coder\"\n  version           = \"4.7.3\"\n  agent_id          = coder_agent.main.id\n  workdir           = \"/path/to/project\"  # Set to your project directory\n  enable_ai_gateway = true\n}","chunkId":"ai-coder/ai-gateway/clients/claude-code#pre-configuring-in-templates"}]
sources: [{"chunkId":"ai-coder/ai-gateway/clients/claude-code#pre-configuring-in-templates","url":"/docs/ai-coder/ai-gateway/clients/claude-code#pre-configuring-in-templates","anchor":"pre-configuring-in-templates"}]
---

Explains how template administrators can pre-configure Claude Code via its registry module to inject the session token and gateway base URL for a seamless experience, and how to wire it into Coder Tasks so the agent runs automatically and routes through the gateway.
