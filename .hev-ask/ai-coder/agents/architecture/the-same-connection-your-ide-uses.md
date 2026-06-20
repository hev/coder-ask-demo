---
id: "ai-coder/agents/architecture#the-same-connection-your-ide-uses"
title: "Architecture"
heading: "The same connection your IDE uses"
group: "Run AI Coding Agents in Coder"
order: 716
url: "/docs/ai-coder/agents/architecture#the-same-connection-your-ide-uses"
anchor: "the-same-connection-your-ide-uses"
terms: ["same","connection","uses","explains","architectural","insight","agent","reaches","workspaces","tailnet","tunnel","developers","ides","terminals","already","traversing","derp","relay","peer","link","workspace","daemon","always","dials","control","plane","inbound","ports","needed","enabling","agents","does","change","network","requirements","coder","developer","tools","opens","terminal"]
hash: "e6811f73858249b212727cc429888e4d03e18baa5a376218251fc20ae24c3845"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder ssh","chunkId":"ai-coder/agents/architecture#the-same-connection-your-ide-uses"}]
sources: [{"chunkId":"ai-coder/agents/architecture#the-same-connection-your-ide-uses","url":"/docs/ai-coder/agents/architecture#the-same-connection-your-ide-uses","anchor":"the-same-connection-your-ide-uses"}]
---

Explains the key architectural insight that the agent reaches workspaces over the same Tailnet tunnel developers' IDEs, terminals, and SSH already use, traversing a DERP relay or peer-to-peer link to the workspace daemon. The workspace daemon always dials out to the control plane, so no inbound ports are needed and enabling agents does not change workspace network requirements.
