---
id: "reference/api/chats#list-chat-user-prompts"
title: "Chats"
heading: "List chat user prompts"
group: "Reference"
order: 1197
url: "/docs/reference/api/chats#list-chat-user-prompts"
anchor: "list-chat-user-prompts"
terms: ["list","chat","user","prompts","lists","submitted","within","example","request","curl","http","coder","server","8080","experimental","chats","accept","application","json","session","token","text","string","limit","section","tools","ietf","codersdk","chatpromptsresponse","code","samples","apikey","endpoint","subject","change","returns","authored","newest","first","prompt"]
hash: "70c8ddbdd7c47b6cc0c5fb6bc6ea0e30cd848fd99d38b88c27973ec861c37e54"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/experimental/chats/{chat}/prompts \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/chats#list-chat-user-prompts"},{"kind":"code","literal":"{\n  \"prompts\": [\n    {\n      \"id\": 0,\n      \"text\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/chats#list-chat-user-prompts"},{"kind":"code","literal":"GET /api/experimental/chats/{chat}/prompts","chunkId":"reference/api/chats#list-chat-user-prompts"},{"kind":"code","literal":"chat","chunkId":"reference/api/chats#list-chat-user-prompts"},{"kind":"code","literal":"limit","chunkId":"reference/api/chats#list-chat-user-prompts"},{"kind":"value","literal":"section-6","chunkId":"reference/api/chats#list-chat-user-prompts"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/chats#list-chat-user-prompts"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/chats#list-chat-user-prompts"},{"kind":"value","literal":"codersdk.ChatPromptsResponse","chunkId":"reference/api/chats#list-chat-user-prompts"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/chats#list-chat-user-prompts"}]
sources: [{"chunkId":"reference/api/chats#list-chat-user-prompts","url":"/docs/reference/api/chats#list-chat-user-prompts","anchor":"list-chat-user-prompts"}]
---

Lists the user prompts submitted within a chat.
