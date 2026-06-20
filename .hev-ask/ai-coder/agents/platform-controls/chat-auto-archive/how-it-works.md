---
id: "ai-coder/agents/platform-controls/chat-auto-archive#how-it-works"
title: "Auto-Archive"
heading: "How it works"
group: "Run AI Coding Agents in Coder"
order: 759
url: "/docs/ai-coder/agents/platform-controls/chat-auto-archive#how-it-works"
anchor: "how-it-works"
terms: ["works","describes","background","process","scans","root","conversations","whose","most","recent","message","predates","configured","window","flips","archived","evaluating","eligibility","boundaries","cascading","decision","child","chats","ongoing","work","statuses","pinned","never","auto","activity","counts","latest","deleted","across","roles","chat","running","pending","paused","requires"]
hash: "398f5ee4d86d25ed1b1e99a651c507e2e2508b90d4d9446fc2f58b4439e1339b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"root_chat_id","chunkId":"ai-coder/agents/platform-controls/chat-auto-archive#how-it-works"},{"kind":"code","literal":"running","chunkId":"ai-coder/agents/platform-controls/chat-auto-archive#how-it-works"},{"kind":"code","literal":"pending","chunkId":"ai-coder/agents/platform-controls/chat-auto-archive#how-it-works"},{"kind":"code","literal":"paused","chunkId":"ai-coder/agents/platform-controls/chat-auto-archive#how-it-works"},{"kind":"code","literal":"requires_action","chunkId":"ai-coder/agents/platform-controls/chat-auto-archive#how-it-works"}]
sources: [{"chunkId":"ai-coder/agents/platform-controls/chat-auto-archive#how-it-works","url":"/docs/ai-coder/agents/platform-controls/chat-auto-archive#how-it-works","anchor":"how-it-works"}]
---

Describes how a background process scans for root conversations whose most recent message predates the configured window and flips them to archived, evaluating eligibility at UTC day boundaries and cascading the decision to child chats. Conversations with ongoing-work statuses and pinned root conversations are never auto-archived, and activity counts the latest non-deleted message across all roles.
