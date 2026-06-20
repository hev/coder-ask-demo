---
id: "reference/api/chats#edit-chat-message"
title: "Chats"
heading: "Edit chat message"
group: "Reference"
order: 1190
url: "/docs/reference/api/chats#edit-chat-message"
anchor: "edit-chat-message"
terms: ["edit","chat","message","edits","existing","within","replacing","content","optional","model","configuration","returns","updated","token","usage","example","request","curl","patch","http","coder","server","8080","experimental","chats","messages","type","application","json","accept","session","string","line","file","8a0cfb4f","ddc9","436d","91bb","75133c583767","name"]
hash: "648c4bee8cf40432cb1332e4ad165d23a29da153e4787c491d5c244cc4b7cd62"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/experimental/chats/{chat}/messages/{message} \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/chats#edit-chat-message"},{"kind":"code","literal":"{\n  \"content\": [\n    {\n      \"content\": \"string\",\n      \"end_line\": 0,\n      \"file_id\": \"8a0cfb4f-ddc9-436d-91bb-75133c583767\",\n      \"file_name\": \"string\",\n      \"start_line\": 0,\n      \"text\": \"string\",\n      \"type\": \"text\"\n    }\n  ],\n  \"model_config_id\": \"f5fb4d91-62ca-4377-9ee6-5d43ba00d205\"\n}","chunkId":"reference/api/chats#edit-chat-message"},{"kind":"code","literal":"PATCH /api/experimental/chats/{chat}/messages/{message}","chunkId":"reference/api/chats#edit-chat-message"},{"kind":"code","literal":"chat","chunkId":"reference/api/chats#edit-chat-message"},{"kind":"code","literal":"message","chunkId":"reference/api/chats#edit-chat-message"},{"kind":"code","literal":"body","chunkId":"reference/api/chats#edit-chat-message"},{"kind":"value","literal":"section-6","chunkId":"reference/api/chats#edit-chat-message"},{"kind":"value","literal":"codersdk.EditChatMessageRequest","chunkId":"reference/api/chats#edit-chat-message"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/chats#edit-chat-message"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/chats#edit-chat-message"},{"kind":"value","literal":"codersdk.EditChatMessageResponse","chunkId":"reference/api/chats#edit-chat-message"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/chats#edit-chat-message"}]
sources: [{"chunkId":"reference/api/chats#edit-chat-message","url":"/docs/reference/api/chats#edit-chat-message","anchor":"edit-chat-message"}]
---

Edits an existing message within a chat by chat and message ID, replacing its content and optional model configuration, and returns the updated message with token usage.
