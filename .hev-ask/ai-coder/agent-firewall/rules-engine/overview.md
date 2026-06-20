---
id: "ai-coder/agent-firewall/rules-engine#overview"
title: "Rules Engine"
heading: "Overview"
group: "Run AI Coding Agents in Coder"
order: 692
url: "/docs/ai-coder/agent-firewall/rules-engine#overview"
anchor: "overview"
terms: ["overview","describes","rules","engine","syntax","filtering","http","https","requests","method","domain","path","keys","wildcards","comma","separated","values","omitted","match","everything","multiple","together","request","matching","rule","denied","default","allowlist","github","methods","paths","exact","subdomains","post","example","users","posts","three","rulesengine","value"]
hash: "508b5413c952b836962fac38657ed346e07d1597edca1207ed6958ccc9eb4b49"
mode: "agent-primary"
facts: [{"kind":"code","literal":"allowlist:\n  - domain=github.com # All methods, all paths for github.com (exact match)\n  - domain=*.github.com # All subdomains of github.com\n  - method=GET,POST domain=api.example.com # GET/POST to api.example.com (exact match)\n  - domain=api.example.com path=/users,/posts # Multiple paths\n  - method=GET domain=github.com path=/api/* # All three keys","chunkId":"ai-coder/agent-firewall/rules-engine#overview"},{"kind":"code","literal":"rulesengine","chunkId":"ai-coder/agent-firewall/rules-engine#overview"},{"kind":"code","literal":"key=value [key=value ...]","chunkId":"ai-coder/agent-firewall/rules-engine#overview"},{"kind":"code","literal":"method","chunkId":"ai-coder/agent-firewall/rules-engine#overview"},{"kind":"code","literal":"GET","chunkId":"ai-coder/agent-firewall/rules-engine#overview"},{"kind":"code","literal":"POST","chunkId":"ai-coder/agent-firewall/rules-engine#overview"},{"kind":"code","literal":"PUT","chunkId":"ai-coder/agent-firewall/rules-engine#overview"},{"kind":"code","literal":"DELETE","chunkId":"ai-coder/agent-firewall/rules-engine#overview"},{"kind":"code","literal":"domain","chunkId":"ai-coder/agent-firewall/rules-engine#overview"},{"kind":"code","literal":"github.com","chunkId":"ai-coder/agent-firewall/rules-engine#overview"},{"kind":"code","literal":"*.example.com","chunkId":"ai-coder/agent-firewall/rules-engine#overview"},{"kind":"code","literal":"path","chunkId":"ai-coder/agent-firewall/rules-engine#overview"},{"kind":"code","literal":"/api/users","chunkId":"ai-coder/agent-firewall/rules-engine#overview"},{"kind":"code","literal":"/api/*/users","chunkId":"ai-coder/agent-firewall/rules-engine#overview"},{"kind":"value","literal":"e.g","chunkId":"ai-coder/agent-firewall/rules-engine#overview"}]
sources: [{"chunkId":"ai-coder/agent-firewall/rules-engine#overview","url":"/docs/ai-coder/agent-firewall/rules-engine#overview","anchor":"overview"}]
---

Describes the rules-engine syntax for filtering HTTP and HTTPS requests using method, domain, and path keys with wildcards and comma-separated values. Omitted keys match everything, multiple rules are OR'd together, and any request not matching a rule is denied by default.
