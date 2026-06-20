---
id: "ai-coder/agent-firewall/rules-engine#multipath"
title: "Rules Engine"
heading: "Multipath"
group: "Run AI Coding Agents in Coder"
order: 691
url: "/docs/ai-coder/agent-firewall/rules-engine#multipath"
anchor: "multipath"
terms: ["multipath","explains","multiple","paths","specified","single","allowlist","rule","separating","commas","warns","trailing","slash","wildcard","pattern","does","include","base","path","both","must","listed","match","domain","example","users","posts","comments","note","specify"]
hash: "4f885c5ae38e25e882f8dac71aa66752e4b94ac13e421d7c52ee63684e5e5f88"
mode: "agent-primary"
facts: [{"kind":"code","literal":"allowlist:\n  - domain=api.example.com path=/users,/posts,/comments\n  - domain=api.example.com path=/api,/api/*","chunkId":"ai-coder/agent-firewall/rules-engine#multipath"},{"kind":"code","literal":"NOTE","chunkId":"ai-coder/agent-firewall/rules-engine#multipath"},{"kind":"code","literal":"/api/*","chunkId":"ai-coder/agent-firewall/rules-engine#multipath"},{"kind":"code","literal":"/api","chunkId":"ai-coder/agent-firewall/rules-engine#multipath"},{"kind":"code","literal":"path=/api,/api/*","chunkId":"ai-coder/agent-firewall/rules-engine#multipath"}]
sources: [{"chunkId":"ai-coder/agent-firewall/rules-engine#multipath","url":"/docs/ai-coder/agent-firewall/rules-engine#multipath","anchor":"multipath"}]
---

Explains that multiple paths can be specified in a single allowlist rule by separating them with commas, and warns that a trailing-slash wildcard pattern does not include the base path, so both must be listed to match each.
