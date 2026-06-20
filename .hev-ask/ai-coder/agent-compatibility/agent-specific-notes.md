---
id: "ai-coder/agent-compatibility#agent-specific-notes"
title: "Agent Compatibility"
heading: "Agent-specific notes"
group: "Run AI Coding Agents in Coder"
order: 665
url: "/docs/ai-coder/agent-compatibility#agent-specific-notes"
anchor: "agent-specific-notes"
terms: ["agent","specific","notes","provides","caveats","session","persistence","across","several","coding","agents","covering","stores","data","disk","growth","concerns","sidecar","files","must","preserved","rebrands","server","side","versus","local","storage","lose","full","context","restart","claude","projects","general","sessionretention","config","restore","chat","history","enable"]
hash: "01ef1114bb83ca7d391b295616d49b310bb7fa86bcf4593d2064d77c45b21f6f"
mode: "agent-primary"
facts: [{"kind":"code","literal":"~/.claude/projects/","chunkId":"ai-coder/agent-compatibility#agent-specific-notes"},{"kind":"code","literal":"-wal","chunkId":"ai-coder/agent-compatibility#agent-specific-notes"},{"kind":"code","literal":"-shm","chunkId":"ai-coder/agent-compatibility#agent-specific-notes"},{"kind":"code","literal":"general.sessionRetention","chunkId":"ai-coder/agent-compatibility#agent-specific-notes"},{"kind":"code","literal":"~/.config/amp/","chunkId":"ai-coder/agent-compatibility#agent-specific-notes"},{"kind":"code","literal":"--restore-chat-history","chunkId":"ai-coder/agent-compatibility#agent-specific-notes"},{"kind":"code","literal":"enable_state_persistence","chunkId":"ai-coder/agent-compatibility#agent-specific-notes"}]
sources: [{"chunkId":"ai-coder/agent-compatibility#agent-specific-notes","url":"/docs/ai-coder/agent-compatibility#agent-specific-notes","anchor":"agent-specific-notes"}]
---

Provides per-agent caveats for session persistence across several coding agents, covering how each stores session data, disk-growth concerns, sidecar files that must be preserved, rebrands, server-side versus local storage, and which agents lose full context on restart.
