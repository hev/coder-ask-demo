---
id: "ai-coder/agents/platform-controls/template-optimization#pre-install-tools-and-dependencies"
title: "Template Optimization"
heading: "Pre-install tools and dependencies"
group: "Run AI Coding Agents in Coder"
order: 792
url: "/docs/ai-coder/agents/platform-controls/template-optimization#pre-install-tools-and-dependencies"
anchor: "pre-install-tools-and-dependencies"
terms: ["install","tools","dependencies","recommends","installing","everything","agent","workspace","needs","ready","immediately","after","provisioning","including","language","runtimes","build","common","utilities","project","specific","credentials","author","info","also","advises","cloning","target","repository","setting","working","directory","starts","right","place","resource","coder","main","linux","arch"]
hash: "176d3d2f7606af8648f17318b956908aac1d4a9b60632b7bc06273ed94465851"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"coder_agent\" \"main\" {\n  os   = \"linux\"\n  arch = \"amd64\"\n  dir  = \"/home/coder/payments-service\"\n}","chunkId":"ai-coder/agents/platform-controls/template-optimization#pre-install-tools-and-dependencies"},{"kind":"code","literal":"git","chunkId":"ai-coder/agents/platform-controls/template-optimization#pre-install-tools-and-dependencies"},{"kind":"code","literal":"curl","chunkId":"ai-coder/agents/platform-controls/template-optimization#pre-install-tools-and-dependencies"},{"kind":"code","literal":"jq","chunkId":"ai-coder/agents/platform-controls/template-optimization#pre-install-tools-and-dependencies"},{"kind":"code","literal":"make","chunkId":"ai-coder/agents/platform-controls/template-optimization#pre-install-tools-and-dependencies"},{"kind":"code","literal":"docker","chunkId":"ai-coder/agents/platform-controls/template-optimization#pre-install-tools-and-dependencies"},{"kind":"value","literal":"e.g","chunkId":"ai-coder/agents/platform-controls/template-optimization#pre-install-tools-and-dependencies"}]
sources: [{"chunkId":"ai-coder/agents/platform-controls/template-optimization#pre-install-tools-and-dependencies","url":"/docs/ai-coder/agents/platform-controls/template-optimization#pre-install-tools-and-dependencies","anchor":"pre-install-tools-and-dependencies"}]
---

Recommends pre-installing everything an agent workspace needs so it is ready immediately after provisioning, including language runtimes and build tools, common CLI utilities, project-specific dependencies, and git credentials and author info. Also advises pre-cloning the target repository and setting the working directory so the agent starts in the right place.
