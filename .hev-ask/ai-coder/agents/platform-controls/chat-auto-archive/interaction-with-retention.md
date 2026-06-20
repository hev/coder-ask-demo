---
id: "ai-coder/agents/platform-controls/chat-auto-archive#interaction-with-retention"
title: "Auto-Archive"
heading: "Interaction with retention"
group: "Run AI Coding Agents in Coder"
order: 760
url: "/docs/ai-coder/agents/platform-controls/chat-auto-archive#interaction-with-retention"
anchor: "interaction-with-retention"
terms: ["interaction","retention","clarifies","auto","archive","deletion","independent","window","moves","inactive","chats","archived","later","deletes","been","long","enough","windows","stack","additively","archiving","resets","clock","setting","either","value","zero","disables","step","days","controls","control","does","default","state","disabled","orphaned","chat","files","conversation"]
hash: "ee94fded9f773d234a2c450848434628376eaf787b0c755b6e79bff60acd4b0f"
mode: "agent-primary"
facts: [{"kind":"code","literal":"auto_archive_days","chunkId":"ai-coder/agents/platform-controls/chat-auto-archive#interaction-with-retention"},{"kind":"code","literal":"retention_days","chunkId":"ai-coder/agents/platform-controls/chat-auto-archive#interaction-with-retention"},{"kind":"code","literal":"auto_archive_days + retention_days","chunkId":"ai-coder/agents/platform-controls/chat-auto-archive#interaction-with-retention"}]
sources: [{"chunkId":"ai-coder/agents/platform-controls/chat-auto-archive#interaction-with-retention","url":"/docs/ai-coder/agents/platform-controls/chat-auto-archive#interaction-with-retention","anchor":"interaction-with-retention"}]
---

Clarifies that auto-archive and deletion are independent: the auto-archive window moves inactive chats to archived, and the retention window later deletes chats that have been archived long enough. The two windows stack additively, archiving resets the retention clock, and setting either value to zero disables that step.
