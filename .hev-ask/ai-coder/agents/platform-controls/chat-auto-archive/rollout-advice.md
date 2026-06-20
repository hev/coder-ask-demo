---
id: "ai-coder/agents/platform-controls/chat-auto-archive#rollout-advice"
title: "Auto-Archive"
heading: "Rollout advice"
group: "Run AI Coding Agents in Coder"
order: 762
url: "/docs/ai-coder/agents/platform-controls/chat-auto-archive#rollout-advice"
anchor: "rollout-advice"
terms: ["rollout","advice","advises","auto","archive","disabled","default","upgrading","archives","nothing","until","admin","opts","first","tick","after","enabling","deployment","history","processes","bounded","number","root","chats","large","backlog","spans","many","ticks","intentional","avoid","stalling","rest","purge","feature","resetting","value","zero","dbpurge","days"]
hash: "c8d5af54e77834f73000be6c9ac4c3e7e292c948303466b8e2d66e5821db4d75"
mode: "agent-primary"
facts: [{"kind":"code","literal":"dbpurge","chunkId":"ai-coder/agents/platform-controls/chat-auto-archive#rollout-advice"},{"kind":"code","literal":"auto_archive_days","chunkId":"ai-coder/agents/platform-controls/chat-auto-archive#rollout-advice"}]
sources: [{"chunkId":"ai-coder/agents/platform-controls/chat-auto-archive#rollout-advice","url":"/docs/ai-coder/agents/platform-controls/chat-auto-archive#rollout-advice","anchor":"rollout-advice"}]
---

Advises that auto-archive is disabled by default so upgrading archives nothing until an admin opts in, and that the first tick after enabling on a deployment with history processes a bounded number of root chats per run so a large backlog spans many ticks. This is intentional to avoid stalling the rest of the purge job, and the feature is disabled by resetting the value to zero.
