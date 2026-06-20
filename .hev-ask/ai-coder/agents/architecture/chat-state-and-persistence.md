---
id: "ai-coder/agents/architecture#chat-state-and-persistence"
title: "Architecture"
heading: "Chat state and persistence"
group: "Run AI Coding Agents in Coder"
order: 712
url: "/docs/ai-coder/agents/architecture#chat-state-and-persistence"
anchor: "chat-state-and-persistence"
terms: ["chat","state","persistence","details","data","lives","control","plane","database","including","metadata","individual","messages","compacted","context","summaries","queued","because","history","survives","workspace","stops","rebuilds","admins","inspect","chats","audit","agent","resume","against","last","checkpoint","stored","status","owner","associated","timestamps","parent","child","relationships"]
hash: "2c46811c649d836d1d09c12a423a890717961cf07814cc893d3ab0362aed8471"
mode: "agent-primary"
facts: []
sources: [{"chunkId":"ai-coder/agents/architecture#chat-state-and-persistence","url":"/docs/ai-coder/agents/architecture#chat-state-and-persistence","anchor":"chat-state-and-persistence"}]
---

Details that all chat data lives in the control-plane database, including chat metadata, individual messages, compacted context summaries, and queued messages. Because state is in the database, history survives workspace stops and rebuilds, admins can inspect chats for audit, and the agent can resume against a new workspace from the last checkpoint.
