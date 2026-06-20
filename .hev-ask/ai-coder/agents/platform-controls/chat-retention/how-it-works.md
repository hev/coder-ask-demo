---
id: "ai-coder/agents/platform-controls/chat-retention#how-it-works"
title: "Data Retention"
heading: "How it works"
group: "Run AI Coding Agents in Coder"
order: 769
url: "/docs/ai-coder/agents/platform-controls/chat-retention#how-it-works"
anchor: "how-it-works"
terms: ["works","describes","periodic","background","process","removes","expired","conversation","data","deleting","only","archived","conversations","once","exceed","retention","period","along","their","messages","diff","statuses","queued","cascade","orphaned","files","longer","referenced","active","recently","also","deleted","both","operations","fixed","size","batches","runs","approximately","every"]
hash: "1b10dab5e1e36d98fa278e10a25ad844a6c82fe7420eb0e8e8acffe08cc1ec42"
mode: "agent-primary"
facts: []
sources: [{"chunkId":"ai-coder/agents/platform-controls/chat-retention#how-it-works","url":"/docs/ai-coder/agents/platform-controls/chat-retention#how-it-works","anchor":"how-it-works"}]
---

Describes a periodic background process that removes expired conversation data, deleting only archived conversations once they exceed the retention period along with their messages, diff statuses, and queued messages via cascade. Orphaned files no longer referenced by any active or recently-archived conversation are also deleted, and both operations run in fixed-size batches.
