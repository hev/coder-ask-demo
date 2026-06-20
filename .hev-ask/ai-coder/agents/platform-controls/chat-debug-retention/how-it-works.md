---
id: "ai-coder/agents/platform-controls/chat-debug-retention#how-it-works"
title: "Debug Data Retention"
heading: "How it works"
group: "Run AI Coding Agents in Coder"
order: 765
url: "/docs/ai-coder/agents/platform-controls/chat-debug-retention#how-it-works"
anchor: "how-it-works"
terms: ["works","describes","background","process","removes","debug","runs","older","retention","period","cascades","deletion","their","steps","clock","uses","last","write","timestamp","rather","chat","archive","time","even","long","stuck","progress","purged","once","passes","cutoff","updated","configured","deleted","cascade","updatedat","value","reflects","does","remains"]
hash: "8d3c237fd612513a161c8af0cb1aab7465768be3e5e41ba95843d881b5b07dbd"
mode: "agent-primary"
facts: [{"kind":"code","literal":"updated_at","chunkId":"ai-coder/agents/platform-controls/chat-debug-retention#how-it-works"}]
sources: [{"chunkId":"ai-coder/agents/platform-controls/chat-debug-retention#how-it-works","url":"/docs/ai-coder/agents/platform-controls/chat-debug-retention#how-it-works","anchor":"how-it-works"}]
---

Describes a background process that removes debug runs older than the retention period and cascades deletion to their steps. The retention clock uses the debug run's last-write timestamp rather than the chat archive time, so even a long-stuck in-progress run can be purged once that timestamp passes the cutoff.
