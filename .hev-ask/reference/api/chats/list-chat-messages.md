---
id: "reference/api/chats#list-chat-messages"
title: "Chats"
heading: "List chat messages"
group: "Reference"
order: 1195
url: "/docs/reference/api/chats#list-chat-messages"
anchor: "list-chat-messages"
terms: ["list","chat","messages","lists","returning","turn","content","role","token","usage","details","example","request","curl","http","coder","server","8080","experimental","chats","accept","application","json","session","before","after","limit","section","tools","ietf","codersdk","chatmessagesresponse","code","samples","apikey","endpoint","subject","change","parameters","name"]
hash: "65f5d927be59e6ddac5c075be3c1022ffa259549acc5bf347f61a2afa27187ea"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/experimental/chats/{chat}/messages \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/chats#list-chat-messages"},{"kind":"code","literal":"GET /api/experimental/chats/{chat}/messages","chunkId":"reference/api/chats#list-chat-messages"},{"kind":"code","literal":"chat","chunkId":"reference/api/chats#list-chat-messages"},{"kind":"code","literal":"before_id","chunkId":"reference/api/chats#list-chat-messages"},{"kind":"code","literal":"after_id","chunkId":"reference/api/chats#list-chat-messages"},{"kind":"code","literal":"limit","chunkId":"reference/api/chats#list-chat-messages"},{"kind":"value","literal":"section-6","chunkId":"reference/api/chats#list-chat-messages"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/chats#list-chat-messages"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/chats#list-chat-messages"},{"kind":"value","literal":"codersdk.ChatMessagesResponse","chunkId":"reference/api/chats#list-chat-messages"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/chats#list-chat-messages"}]
sources: [{"chunkId":"reference/api/chats#list-chat-messages","url":"/docs/reference/api/chats#list-chat-messages","anchor":"list-chat-messages"}]
---

Lists the messages in a chat, returning each turn's content, role, and token-usage details.
