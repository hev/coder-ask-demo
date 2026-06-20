---
id: "ai-coder/agent-firewall/rules-engine#wildcard-symbol-for-paths"
title: "Rules Engine"
heading: "Wildcard Symbol for Paths"
group: "Run AI Coding Agents in Coder"
order: 695
url: "/docs/ai-coder/agent-firewall/rules-engine#wildcard-symbol-for-paths"
anchor: "wildcard-symbol-for-paths"
terms: ["wildcard","symbol","paths","explains","path","matches","slash","separated","segments","matching","exactly","segment","except","more","must","match","entire","rather","part","users","posts","details","user","parts","slashes","pattern","does","subpaths","important","special","behavior","cannot","like"]
hash: "74ef0e8959400638a00be2a71a5f7de8ab4b5d087a58bfa1b8ba89d269b823bf"
mode: "agent-primary"
facts: [{"kind":"code","literal":"/api/users","chunkId":"ai-coder/agent-firewall/rules-engine#wildcard-symbol-for-paths"},{"kind":"code","literal":"/api/users/123","chunkId":"ai-coder/agent-firewall/rules-engine#wildcard-symbol-for-paths"},{"kind":"code","literal":"/api/*","chunkId":"ai-coder/agent-firewall/rules-engine#wildcard-symbol-for-paths"},{"kind":"code","literal":"/api/posts","chunkId":"ai-coder/agent-firewall/rules-engine#wildcard-symbol-for-paths"},{"kind":"code","literal":"/api","chunkId":"ai-coder/agent-firewall/rules-engine#wildcard-symbol-for-paths"},{"kind":"code","literal":"/api/*/users","chunkId":"ai-coder/agent-firewall/rules-engine#wildcard-symbol-for-paths"},{"kind":"code","literal":"/api/v1/users","chunkId":"ai-coder/agent-firewall/rules-engine#wildcard-symbol-for-paths"},{"kind":"code","literal":"/api/v2/users","chunkId":"ai-coder/agent-firewall/rules-engine#wildcard-symbol-for-paths"},{"kind":"code","literal":"/api/v1/v2/users","chunkId":"ai-coder/agent-firewall/rules-engine#wildcard-symbol-for-paths"},{"kind":"code","literal":"/*/users","chunkId":"ai-coder/agent-firewall/rules-engine#wildcard-symbol-for-paths"},{"kind":"code","literal":"/v1/users","chunkId":"ai-coder/agent-firewall/rules-engine#wildcard-symbol-for-paths"},{"kind":"code","literal":"/api/v1/*","chunkId":"ai-coder/agent-firewall/rules-engine#wildcard-symbol-for-paths"},{"kind":"code","literal":"/api/v1/users/123/details","chunkId":"ai-coder/agent-firewall/rules-engine#wildcard-symbol-for-paths"},{"kind":"code","literal":"/api/v1","chunkId":"ai-coder/agent-firewall/rules-engine#wildcard-symbol-for-paths"},{"kind":"code","literal":"/api/user*","chunkId":"ai-coder/agent-firewall/rules-engine#wildcard-symbol-for-paths"}]
sources: [{"chunkId":"ai-coder/agent-firewall/rules-engine#wildcard-symbol-for-paths","url":"/docs/ai-coder/agent-firewall/rules-engine#wildcard-symbol-for-paths","anchor":"wildcard-symbol-for-paths"}]
---

Explains how the path wildcard matches slash-separated segments, matching exactly one segment except when at the end where it matches one or more, and that the wildcard must match an entire segment rather than part of one.
