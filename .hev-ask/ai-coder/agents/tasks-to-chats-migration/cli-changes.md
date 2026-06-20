---
id: "ai-coder/agents/tasks-to-chats-migration#cli-changes"
title: "Tasks to Chats API Migration"
heading: "CLI changes"
group: "Run AI Coding Agents in Coder"
order: 801
url: "/docs/ai-coder/agents/tasks-to-chats-migration#cli-changes"
anchor: "cli-changes"
terms: ["changes","explains","tasks","remains","separate","coder","longer","ships","interactive","agents","directing","users","chat","automation","maps","former","verbs","their","chats","equivalents","such","creating","listing","streaming","interrupting","resuming","task","create","post","list","logs","stream","pause","interrupt","resume","direct","calls","equivalent","websocket","send"]
hash: "b64be1cb11f6b49f9011722121a145aa51f1df1b1edec12c463e7ba5cf0e4a68"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder task","chunkId":"ai-coder/agents/tasks-to-chats-migration#cli-changes"},{"kind":"code","literal":"coder task create","chunkId":"ai-coder/agents/tasks-to-chats-migration#cli-changes"},{"kind":"code","literal":"POST /chats","chunkId":"ai-coder/agents/tasks-to-chats-migration#cli-changes"},{"kind":"code","literal":"coder task list","chunkId":"ai-coder/agents/tasks-to-chats-migration#cli-changes"},{"kind":"code","literal":"GET /chats","chunkId":"ai-coder/agents/tasks-to-chats-migration#cli-changes"},{"kind":"code","literal":"coder task logs","chunkId":"ai-coder/agents/tasks-to-chats-migration#cli-changes"},{"kind":"code","literal":"GET /chats/{chat}/stream","chunkId":"ai-coder/agents/tasks-to-chats-migration#cli-changes"},{"kind":"code","literal":"coder task pause","chunkId":"ai-coder/agents/tasks-to-chats-migration#cli-changes"},{"kind":"code","literal":"POST /chats/{chat}/interrupt","chunkId":"ai-coder/agents/tasks-to-chats-migration#cli-changes"},{"kind":"code","literal":"coder task resume","chunkId":"ai-coder/agents/tasks-to-chats-migration#cli-changes"}]
sources: [{"chunkId":"ai-coder/agents/tasks-to-chats-migration#cli-changes","url":"/docs/ai-coder/agents/tasks-to-chats-migration#cli-changes","anchor":"cli-changes"}]
---

Explains that the Tasks CLI remains separate and that Coder no longer ships an interactive Coder Agents TUI, directing users to the web UI for interactive chat and the API for automation. Maps the former Tasks CLI verbs to their Chats equivalents such as creating, listing, streaming, interrupting, and resuming chats.
