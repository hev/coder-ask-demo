---
id: "ai-coder/agents/architecture#what-runs-where"
title: "Architecture"
heading: "What runs where"
group: "Run AI Coding Agents in Coder"
order: 718
url: "/docs/ai-coder/agents/architecture#what-runs-where"
anchor: "what-runs-where"
terms: ["runs","lays","split","responsibilities","between","control","plane","workspace","agent","loop","chat","state","auth","user","identity","model","configuration","live","while","file","shell","execution","operations","builds","zero","awareness","looks","identical","manually","created","understanding","central","security","responsibility","details","prompt","processing","tool","dispatch","step"]
hash: "93fb39bd4b2efd0167c378920fdc7ae44a6e130149cb87c2d42f6c9c30fe68a7"
mode: "agent-primary"
facts: []
sources: [{"chunkId":"ai-coder/agents/architecture#what-runs-where","url":"/docs/ai-coder/agents/architecture#what-runs-where","anchor":"what-runs-where"}]
---

Lays out the split of responsibilities between the control plane and the workspace: the agent loop, chat state, git auth, user identity, and model configuration live in the control plane, while file I/O, shell execution, git operations, and builds run in the workspace. The workspace has zero AI awareness and looks identical to a manually created one.
