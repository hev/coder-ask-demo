---
id: "reference/api/chats#interrupt-chat"
title: "Chats"
heading: "Interrupt chat"
group: "Reference"
order: 1194
url: "/docs/reference/api/chats#interrupt-chat"
anchor: "interrupt-chat"
terms: ["interrupt","chat","interrupts","progress","turn","stopping","agent","current","generation","tool","execution","example","request","curl","post","http","coder","server","8080","experimental","chats","accept","application","json","session","token","section","tools","ietf","codersdk","code","samples","apikey","endpoint","subject","change","parameters","name","type","required"]
hash: "939527fb449eab670b73b79e49c5f557bca375134f7edd13c9de5372226839d2"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/experimental/chats/{chat}/interrupt \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/chats#interrupt-chat"},{"kind":"code","literal":"POST /api/experimental/chats/{chat}/interrupt","chunkId":"reference/api/chats#interrupt-chat"},{"kind":"code","literal":"chat","chunkId":"reference/api/chats#interrupt-chat"},{"kind":"value","literal":"section-6","chunkId":"reference/api/chats#interrupt-chat"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/chats#interrupt-chat"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/chats#interrupt-chat"},{"kind":"value","literal":"codersdk.Chat","chunkId":"reference/api/chats#interrupt-chat"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/chats#interrupt-chat"}]
sources: [{"chunkId":"reference/api/chats#interrupt-chat","url":"/docs/reference/api/chats#interrupt-chat","anchor":"interrupt-chat"}]
---

Interrupts an in-progress chat turn, stopping the AI agent's current generation or tool execution.
