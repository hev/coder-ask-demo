---
id: "ai-coder/agents/tasks-to-chats-migration#key-architectural-differences"
title: "Tasks to Chats API Migration"
heading: "Key architectural differences"
group: "Run AI Coding Agents in Coder"
order: 805
url: "/docs/ai-coder/agents/tasks-to-chats-migration#key-architectural-differences"
anchor: "key-architectural-differences"
terms: ["architectural","differences","summarizes","structural","changes","tasks","chats","before","endpoint","mapping","agent","loop","moves","inside","workspace","control","plane","credentials","stay","auto","selects","templates","provisions","demand","instead","taking","fixed","template","version","chat","state","database","model","becomes","multi","turn","queuing","editing","updates","switch"]
hash: "92b3bc9e0050de3e36634868098d8338bb2ee93dc18eae3e018f1529da97759a"
mode: "agent-primary"
facts: [{"kind":"code","literal":"template_version_id","chunkId":"ai-coder/agents/tasks-to-chats-migration#key-architectural-differences"},{"kind":"code","literal":"coder_ai_task","chunkId":"ai-coder/agents/tasks-to-chats-migration#key-architectural-differences"},{"kind":"code","literal":"coder_task","chunkId":"ai-coder/agents/tasks-to-chats-migration#key-architectural-differences"},{"kind":"code","literal":"GET .../logs","chunkId":"ai-coder/agents/tasks-to-chats-migration#key-architectural-differences"},{"kind":"code","literal":"GET .../stream","chunkId":"ai-coder/agents/tasks-to-chats-migration#key-architectural-differences"}]
sources: [{"chunkId":"ai-coder/agents/tasks-to-chats-migration#key-architectural-differences","url":"/docs/ai-coder/agents/tasks-to-chats-migration#key-architectural-differences","anchor":"key-architectural-differences"}]
---

Summarizes the structural changes from Tasks to Chats before endpoint mapping: the agent loop moves from inside the workspace to the control plane, credentials stay out of the workspace, the agent auto-selects templates and provisions on demand instead of taking a fixed template version, chat state moves to the database, the model becomes multi-turn with queuing and editing, updates switch from polling to WebSocket streaming, and sub-agents become available.
