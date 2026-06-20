---
id: "ai-coder/agents/platform-controls/template-optimization#configure-network-boundaries"
title: "Template Optimization"
heading: "Configure network boundaries"
group: "Run AI Coding Agents in Coder"
order: 789
url: "/docs/ai-coder/agents/platform-controls/template-optimization#configure-network-boundaries"
anchor: "configure-network-boundaries"
terms: ["configure","network","boundaries","argues","workspace","agent","boundary","because","functionality","lives","control","plane","workspaces","need","outbound","access","only","provider","while","everything","else","blocked","explains","level","more","robust","process","command","blocking","cannot","route","around","connection","simply","fails","want","deliberate","architectural","advantage","running"]
hash: "46639de8855c3e7796a65e495ca17a7d5ed0a9abeb4f478d9657d03e0ca26009"
mode: "agent-primary"
facts: []
sources: [{"chunkId":"ai-coder/agents/platform-controls/template-optimization#configure-network-boundaries","url":"/docs/ai-coder/agents/platform-controls/template-optimization#configure-network-boundaries","anchor":"configure-network-boundaries"}]
---

Argues that the workspace is the agent's network boundary and that, because all AI functionality lives in the control plane, agent workspaces need outbound access only to the control plane and the git provider while everything else can be blocked. Explains that network-level boundaries are more robust than process-level command blocking because the agent cannot route around a connection that simply fails.
