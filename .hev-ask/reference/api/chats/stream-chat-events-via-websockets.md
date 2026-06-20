---
id: "reference/api/chats#stream-chat-events-via-websockets"
title: "Chats"
heading: "Stream chat events via WebSockets"
group: "Reference"
order: 1201
url: "/docs/reference/api/chats#stream-chat-events-via-websockets"
anchor: "stream-chat-events-via-websockets"
terms: ["stream","chat","events","websockets","streams","real","time","single","websocket","connection","example","request","curl","http","coder","server","8080","experimental","chats","accept","application","json","session","token","section","tools","ietf","codersdk","chatstreamevent","code","samples","apikey","endpoint","subject","change","parameters","name","type","required","description"]
hash: "923a4eff515e0be14de63d7ec3c4d12f1ddad58b483b1b80b9e8b0a655799f79"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/experimental/chats/{chat}/stream \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/chats#stream-chat-events-via-websockets"},{"kind":"code","literal":"GET /api/experimental/chats/{chat}/stream","chunkId":"reference/api/chats#stream-chat-events-via-websockets"},{"kind":"code","literal":"chat","chunkId":"reference/api/chats#stream-chat-events-via-websockets"},{"kind":"value","literal":"section-6","chunkId":"reference/api/chats#stream-chat-events-via-websockets"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/chats#stream-chat-events-via-websockets"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/chats#stream-chat-events-via-websockets"},{"kind":"value","literal":"codersdk.ChatStreamEvent","chunkId":"reference/api/chats#stream-chat-events-via-websockets"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/chats#stream-chat-events-via-websockets"}]
sources: [{"chunkId":"reference/api/chats#stream-chat-events-via-websockets","url":"/docs/reference/api/chats#stream-chat-events-via-websockets","anchor":"stream-chat-events-via-websockets"}]
---

Streams real-time events for a single chat over a WebSocket connection.
