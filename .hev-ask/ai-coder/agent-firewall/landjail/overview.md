---
id: "ai-coder/agent-firewall/landjail#overview"
title: "LandJail"
heading: "Overview"
group: "Run AI Coding Agents in Coder"
order: 679
url: "/docs/ai-coder/agent-firewall/landjail#overview"
anchor: "overview"
terms: ["overview","explains","landjail","uses","landlock","forbid","bind","syscalls","connect","except","http","proxy","port","providing","network","isolation","without","namespace","capabilities","special","docker","permissions","agent","firewall","enforce","restrictions","forbidden","provides","requiring"]
hash: "a1843a66cfb273ae6660a8ac8a9bde243a2052b86ae671faef07cf4c0be412d4"
mode: "agent-primary"
facts: [{"kind":"code","literal":"bind","chunkId":"ai-coder/agent-firewall/landjail#overview"},{"kind":"code","literal":"connect","chunkId":"ai-coder/agent-firewall/landjail#overview"}]
sources: [{"chunkId":"ai-coder/agent-firewall/landjail#overview","url":"/docs/ai-coder/agent-firewall/landjail#overview","anchor":"overview"}]
---

Explains that landjail uses Landlock V4 to forbid all bind syscalls and all connect syscalls except to the HTTP proxy port, providing network isolation without network-namespace capabilities or special Docker permissions.
