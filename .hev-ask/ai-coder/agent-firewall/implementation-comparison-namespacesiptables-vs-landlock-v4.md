---
id: "ai-coder/agent-firewall#implementation-comparison-namespacesiptables-vs-landlock-v4"
title: "Agent Firewall"
heading: "Implementation Comparison: Namespaces+iptables vs Landlock V4"
group: "Run AI Coding Agents in Coder"
order: 675
url: "/docs/ai-coder/agent-firewall#implementation-comparison-namespacesiptables-vs-landlock-v4"
anchor: "implementation-comparison-namespacesiptables-vs-landlock-v4"
terms: ["implementation","comparison","namespaces","iptables","landlock","compares","agent","firewall","isolation","implementations","across","several","dimensions","plus","approach","offers","stronger","bypass","resistance","broad","application","compatibility","traffic","control","needs","elevated","capabilities","modern","enough","kernel","while","special","requires","very","weaker","admin","evil","http","proxy","port"]
hash: "07319cddc145829a7e48cc310a60113170574b1ff5047591a6a3a5392e993a83"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CAP_NET_ADMIN","chunkId":"ai-coder/agent-firewall#implementation-comparison-namespacesiptables-vs-landlock-v4"},{"kind":"code","literal":"evil.com:\u003cHTTP_PROXY_PORT\u003e","chunkId":"ai-coder/agent-firewall#implementation-comparison-namespacesiptables-vs-landlock-v4"},{"kind":"code","literal":"HTTP_PROXY","chunkId":"ai-coder/agent-firewall#implementation-comparison-namespacesiptables-vs-landlock-v4"},{"kind":"value","literal":"3.8","chunkId":"ai-coder/agent-firewall#implementation-comparison-namespacesiptables-vs-landlock-v4"},{"kind":"value","literal":"6.7","chunkId":"ai-coder/agent-firewall#implementation-comparison-namespacesiptables-vs-landlock-v4"}]
sources: [{"chunkId":"ai-coder/agent-firewall#implementation-comparison-namespacesiptables-vs-landlock-v4","url":"/docs/ai-coder/agent-firewall#implementation-comparison-namespacesiptables-vs-landlock-v4","anchor":"implementation-comparison-namespacesiptables-vs-landlock-v4"}]
---

Compares the two Agent Firewall isolation implementations across several dimensions: the namespaces-plus-iptables approach offers stronger bypass resistance, broad application compatibility, and traffic control but needs elevated capabilities and a modern-enough kernel, while the Landlock V4 approach needs no special capabilities but requires a very new kernel and offers weaker isolation and compatibility.
