---
id: "reference/api/chats#watch-chat-workspace-git-state-via-websockets"
title: "Chats"
heading: "Watch chat workspace git state via WebSockets"
group: "Reference"
order: 1205
url: "/docs/reference/api/chats#watch-chat-workspace-git-state-via-websockets"
anchor: "watch-chat-workspace-git-state-via-websockets"
terms: ["watch","chat","workspace","state","websockets","watches","websocket","surfacing","changes","agent","works","example","request","curl","http","coder","server","8080","experimental","chats","stream","accept","application","json","session","token","message","string","repositories","branch","remote","origin","removed","true","repo","root","unified","diff","scanned","2019"]
hash: "8ea33a682573b72f4a23a50bb4d80bfe13e3d7c743e8188962ede5893adc057e"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/experimental/chats/{chat}/stream/git \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/chats#watch-chat-workspace-git-state-via-websockets"},{"kind":"code","literal":"{\n  \"message\": \"string\",\n  \"repositories\": [\n    {\n      \"branch\": \"string\",\n      \"remote_origin\": \"string\",\n      \"removed\": true,\n      \"repo_root\": \"string\",\n      \"unified_diff\": \"string\"\n    }\n  ],\n  \"scanned_at\": \"2019-08-24T14:15:22Z\",\n  \"type\": \"changes\"\n}","chunkId":"reference/api/chats#watch-chat-workspace-git-state-via-websockets"},{"kind":"code","literal":"GET /api/experimental/chats/{chat}/stream/git","chunkId":"reference/api/chats#watch-chat-workspace-git-state-via-websockets"},{"kind":"code","literal":"chat","chunkId":"reference/api/chats#watch-chat-workspace-git-state-via-websockets"},{"kind":"value","literal":"section-6","chunkId":"reference/api/chats#watch-chat-workspace-git-state-via-websockets"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/chats#watch-chat-workspace-git-state-via-websockets"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/chats#watch-chat-workspace-git-state-via-websockets"},{"kind":"value","literal":"codersdk.WorkspaceAgentGitServerMessage","chunkId":"reference/api/chats#watch-chat-workspace-git-state-via-websockets"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/chats#watch-chat-workspace-git-state-via-websockets"}]
sources: [{"chunkId":"reference/api/chats#watch-chat-workspace-git-state-via-websockets","url":"/docs/reference/api/chats#watch-chat-workspace-git-state-via-websockets","anchor":"watch-chat-workspace-git-state-via-websockets"}]
---

Watches the git state of a chat's workspace over a WebSocket, surfacing changes as the agent works.
