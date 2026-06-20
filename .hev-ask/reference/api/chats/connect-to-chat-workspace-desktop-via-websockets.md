---
id: "reference/api/chats#connect-to-chat-workspace-desktop-via-websockets"
title: "Chats"
heading: "Connect to chat workspace desktop via WebSockets"
group: "Reference"
order: 1188
url: "/docs/reference/api/chats#connect-to-chat-workspace-desktop-via-websockets"
anchor: "connect-to-chat-workspace-desktop-via-websockets"
terms: ["connect","chat","workspace","desktop","websockets","opens","binary","websocket","stream","identified","experimental","subject","change","example","request","curl","http","coder","server","8080","chats","session","token","section","tools","ietf","code","samples","apikey","endpoint","parameters","name","type","required","description","path","string","uuid","true","responses"]
hash: "05080d995a80ab2846205869b6134218ce3caf6bad81229871a6bc0342ee6c82"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/experimental/chats/{chat}/stream/desktop \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/chats#connect-to-chat-workspace-desktop-via-websockets"},{"kind":"code","literal":"GET /api/experimental/chats/{chat}/stream/desktop","chunkId":"reference/api/chats#connect-to-chat-workspace-desktop-via-websockets"},{"kind":"code","literal":"chat","chunkId":"reference/api/chats#connect-to-chat-workspace-desktop-via-websockets"},{"kind":"value","literal":"section-6","chunkId":"reference/api/chats#connect-to-chat-workspace-desktop-via-websockets"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/chats#connect-to-chat-workspace-desktop-via-websockets"},{"kind":"value","literal":"section-6.2.2","chunkId":"reference/api/chats#connect-to-chat-workspace-desktop-via-websockets"},{"kind":"value","literal":"6.2.2","chunkId":"reference/api/chats#connect-to-chat-workspace-desktop-via-websockets"}]
sources: [{"chunkId":"reference/api/chats#connect-to-chat-workspace-desktop-via-websockets","url":"/docs/reference/api/chats#connect-to-chat-workspace-desktop-via-websockets","anchor":"connect-to-chat-workspace-desktop-via-websockets"}]
---

Opens a raw binary WebSocket stream of a chat workspace's desktop, identified by chat ID; experimental and subject to change.
