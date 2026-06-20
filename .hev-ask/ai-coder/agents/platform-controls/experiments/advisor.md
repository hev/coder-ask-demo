---
id: "ai-coder/agents/platform-controls/experiments#advisor"
title: "Experiments"
heading: "Advisor"
group: "Run AI Coding Agents in Coder"
order: 773
url: "/docs/ai-coder/agents/platform-controls/experiments#advisor"
anchor: "advisor"
terms: ["advisor","describes","experiment","lets","root","agent","pause","turn","request","strategic","guidance","separate","single","step","tool","less","model","call","returns","concise","advice","parent","rather","user","lists","configuration","fields","defaults","notes","unavailable","plan","mode","subagents","refunds","budget","failure","metered","against","usage","limit"]
hash: "d0e482f05d4d08c3f615cc937fc163b24c23b8025d1f831638a77fc909ea5823"
mode: "agent-primary"
facts: [{"kind":"code","literal":"low","chunkId":"ai-coder/agents/platform-controls/experiments#advisor"},{"kind":"code","literal":"medium","chunkId":"ai-coder/agents/platform-controls/experiments#advisor"},{"kind":"code","literal":"high","chunkId":"ai-coder/agents/platform-controls/experiments#advisor"},{"kind":"code","literal":"GET /api/experimental/chats/config/advisor","chunkId":"ai-coder/agents/platform-controls/experiments#advisor"},{"kind":"code","literal":"PUT /api/experimental/chats/config/advisor","chunkId":"ai-coder/agents/platform-controls/experiments#advisor"}]
sources: [{"chunkId":"ai-coder/agents/platform-controls/experiments#advisor","url":"/docs/ai-coder/agents/platform-controls/experiments#advisor","anchor":"advisor"}]
---

Describes the advisor experiment, which lets a root agent pause its turn to request strategic guidance from a separate single-step, tool-less model call that returns concise advice to the parent rather than the user. Lists its configuration fields and defaults, and notes the advisor is unavailable in plan mode and to subagents, refunds its budget on failure, and is not metered against the parent's usage limit.
