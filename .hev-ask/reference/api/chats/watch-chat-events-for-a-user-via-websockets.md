---
id: "reference/api/chats#watch-chat-events-for-a-user-via-websockets"
title: "Chats"
heading: "Watch chat events for a user via WebSockets"
group: "Reference"
order: 1204
url: "/docs/reference/api/chats#watch-chat-events-for-a-user-via-websockets"
anchor: "watch-chat-events-for-a-user-via-websockets"
terms: ["watch","chat","events","user","websockets","opens","websocket","watches","across","chats","rather","single","example","request","curl","http","coder","server","8080","experimental","accept","application","json","session","token","section","tools","ietf","codersdk","chatwatchevent","code","samples","apikey","endpoint","subject","change","responses","response","agentid","2b1e3b65"]
hash: "eaf32de08d5e805e7ef8615379ca98cd2d66b993452b1e121942cb0d5855b282"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/experimental/chats/watch \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/chats#watch-chat-events-for-a-user-via-websockets"},{"kind":"code","literal":"GET /api/experimental/chats/watch","chunkId":"reference/api/chats#watch-chat-events-for-a-user-via-websockets"},{"kind":"value","literal":"section-6","chunkId":"reference/api/chats#watch-chat-events-for-a-user-via-websockets"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/chats#watch-chat-events-for-a-user-via-websockets"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/chats#watch-chat-events-for-a-user-via-websockets"},{"kind":"value","literal":"codersdk.ChatWatchEvent","chunkId":"reference/api/chats#watch-chat-events-for-a-user-via-websockets"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/chats#watch-chat-events-for-a-user-via-websockets"}]
sources: [{"chunkId":"reference/api/chats#watch-chat-events-for-a-user-via-websockets","url":"/docs/reference/api/chats#watch-chat-events-for-a-user-via-websockets","anchor":"watch-chat-events-for-a-user-via-websockets"}]
---

Opens a WebSocket that watches chat events across all of a user's chats, rather than a single chat.
