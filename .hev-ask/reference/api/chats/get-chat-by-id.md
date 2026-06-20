---
id: "reference/api/chats#get-chat-by-id"
title: "Chats"
heading: "Get chat by ID"
group: "Reference"
order: 1191
url: "/docs/reference/api/chats#get-chat-by-id"
anchor: "get-chat-by-id"
terms: ["chat","fetches","single","including","status","messages","metadata","diff","files","ownership","information","example","request","curl","http","coder","server","8080","experimental","chats","accept","application","json","session","token","section","tools","ietf","codersdk","code","samples","apikey","endpoint","subject","change","parameters","name","type","required","description"]
hash: "7314e11be44472b3b1667f905f780a8408f85da5a03ebe9b0a93c18648f295c7"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/experimental/chats/{chat} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/chats#get-chat-by-id"},{"kind":"code","literal":"GET /api/experimental/chats/{chat}","chunkId":"reference/api/chats#get-chat-by-id"},{"kind":"code","literal":"chat","chunkId":"reference/api/chats#get-chat-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/chats#get-chat-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/chats#get-chat-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/chats#get-chat-by-id"},{"kind":"value","literal":"codersdk.Chat","chunkId":"reference/api/chats#get-chat-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/chats#get-chat-by-id"}]
sources: [{"chunkId":"reference/api/chats#get-chat-by-id","url":"/docs/reference/api/chats#get-chat-by-id","anchor":"get-chat-by-id"}]
---

Fetches a single chat by its ID, including its status, messages metadata, diff status, files, and ownership information.
