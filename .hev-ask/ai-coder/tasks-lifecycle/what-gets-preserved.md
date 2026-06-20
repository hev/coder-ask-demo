---
id: "ai-coder/tasks-lifecycle#what-gets-preserved"
title: "Task Lifecycle"
heading: "What gets preserved"
group: "Run AI Coding Agents in Coder"
order: 975
url: "/docs/ai-coder/tasks-lifecycle#what-gets-preserved"
anchor: "what-gets-preserved"
terms: ["gets","preserved","describes","three","things","survive","pause","server","side","snapshot","last","messages","shown","while","paused","full","agentapi","conversation","history","saved","persistent","storage","state","persistence","enabled","agent","session","context","agents","support","resume","notes","these","best","effort","interrupted","shutdown","lose","without","starts"]
hash: "60ebe4a77642fd5f7b4aab3014e5b462d374cf5f949737579084a67454887a91"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder task logs","chunkId":"ai-coder/tasks-lifecycle#what-gets-preserved"},{"kind":"code","literal":"~/.claude/","chunkId":"ai-coder/tasks-lifecycle#what-gets-preserved"},{"kind":"code","literal":"enable_state_persistence","chunkId":"ai-coder/tasks-lifecycle#what-gets-preserved"}]
sources: [{"chunkId":"ai-coder/tasks-lifecycle#what-gets-preserved","url":"/docs/ai-coder/tasks-lifecycle#what-gets-preserved","anchor":"what-gets-preserved"}]
---

Describes the three things that survive a pause: a server-side log snapshot of the last messages shown while paused, the full AgentAPI conversation history saved to persistent storage when state persistence is enabled, and the agent's own session context on persistent storage for agents that support resume. It notes these are best-effort and that an interrupted shutdown may lose the snapshot or history, and that an agent without resume support starts fresh even though previous messages display.
