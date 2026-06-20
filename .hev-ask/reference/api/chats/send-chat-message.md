---
id: "reference/api/chats#send-chat-message"
title: "Chats"
heading: "Send chat message"
group: "Reference"
order: 1200
url: "/docs/reference/api/chats#send-chat-message"
anchor: "send-chat-message"
terms: ["send","chat","message","sends","supplying","content","optional","model","configuration","advance","agent","conversation","example","request","curl","post","http","coder","server","8080","experimental","chats","messages","type","application","json","accept","session","token","body","section","codersdk","createchatmessagerequest","tools","ietf","createchatmessageresponse","code","samples","apikey","endpoint"]
hash: "ef00c5622414446a6165cf4cbf4ca1dba4b8f9980269637f7018da9124be5f91"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/experimental/chats/{chat}/messages \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/chats#send-chat-message"},{"kind":"code","literal":"POST /api/experimental/chats/{chat}/messages","chunkId":"reference/api/chats#send-chat-message"},{"kind":"code","literal":"chat","chunkId":"reference/api/chats#send-chat-message"},{"kind":"code","literal":"body","chunkId":"reference/api/chats#send-chat-message"},{"kind":"value","literal":"section-6","chunkId":"reference/api/chats#send-chat-message"},{"kind":"value","literal":"codersdk.CreateChatMessageRequest","chunkId":"reference/api/chats#send-chat-message"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/chats#send-chat-message"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/chats#send-chat-message"},{"kind":"value","literal":"codersdk.CreateChatMessageResponse","chunkId":"reference/api/chats#send-chat-message"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/chats#send-chat-message"}]
sources: [{"chunkId":"reference/api/chats#send-chat-message","url":"/docs/reference/api/chats#send-chat-message","anchor":"send-chat-message"}]
---

Sends a new message into a chat, supplying content and optional model configuration to advance the AI agent conversation.
