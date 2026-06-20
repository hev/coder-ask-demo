---
id: "reference/api/chats#list-chat-models"
title: "Chats"
heading: "List chat models"
group: "Reference"
order: 1196
url: "/docs/reference/api/chats#list-chat-models"
anchor: "list-chat-models"
terms: ["list","chat","models","lists","available","chats","example","request","curl","http","coder","server","8080","experimental","accept","application","json","session","token","providers","true","display","name","string","model","provider","unavailable","reason","missing","section","tools","ietf","codersdk","chatmodelsresponse","code","samples","apikey","endpoint","subject","change"]
hash: "a4d0851488599e0ffc8c562244f053258f3f5caa6287995332190aaf54dee954"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/experimental/chats/models \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/chats#list-chat-models"},{"kind":"code","literal":"{\n  \"providers\": [\n    {\n      \"available\": true,\n      \"models\": [\n        {\n          \"display_name\": \"string\",\n          \"id\": \"string\",\n          \"model\": \"string\",\n          \"provider\": \"string\"\n        }\n      ],\n      \"provider\": \"string\",\n      \"unavailable_reason\": \"missing_api_key\"\n    }\n  ]\n}","chunkId":"reference/api/chats#list-chat-models"},{"kind":"code","literal":"GET /api/experimental/chats/models","chunkId":"reference/api/chats#list-chat-models"},{"kind":"value","literal":"section-6","chunkId":"reference/api/chats#list-chat-models"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/chats#list-chat-models"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/chats#list-chat-models"},{"kind":"value","literal":"codersdk.ChatModelsResponse","chunkId":"reference/api/chats#list-chat-models"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/chats#list-chat-models"}]
sources: [{"chunkId":"reference/api/chats#list-chat-models","url":"/docs/reference/api/chats#list-chat-models","anchor":"list-chat-models"}]
---

Lists the AI models available for use in chats.
