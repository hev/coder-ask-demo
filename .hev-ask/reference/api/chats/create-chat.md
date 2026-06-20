---
id: "reference/api/chats#create-chat"
title: "Chats"
heading: "Create chat"
group: "Reference"
order: 1189
url: "/docs/reference/api/chats#create-chat"
anchor: "create-chat"
terms: ["create","chat","creates","agent","accepting","initial","content","labels","model","configuration","server","selection","plan","mode","system","prompt","target","workspace","returns","created","record","example","request","curl","post","http","coder","8080","experimental","chats","type","application","json","accept","session","token","body","section","codersdk","createchatrequest"]
hash: "edd07de3785c1714a9f8a0ffb25cfcb680ebcc1c195f9489c2f1bbcab97d3981"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/experimental/chats \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/chats#create-chat"},{"kind":"code","literal":"POST /api/experimental/chats","chunkId":"reference/api/chats#create-chat"},{"kind":"code","literal":"body","chunkId":"reference/api/chats#create-chat"},{"kind":"value","literal":"section-6","chunkId":"reference/api/chats#create-chat"},{"kind":"value","literal":"codersdk.CreateChatRequest","chunkId":"reference/api/chats#create-chat"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/chats#create-chat"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/chats#create-chat"},{"kind":"value","literal":"codersdk.Chat","chunkId":"reference/api/chats#create-chat"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/chats#create-chat"}]
sources: [{"chunkId":"reference/api/chats#create-chat","url":"/docs/reference/api/chats#create-chat","anchor":"create-chat"}]
---

Creates a new AI-agent chat, accepting initial content, labels, model configuration, MCP server selection, plan mode, system prompt, and the target workspace; returns the created chat record.
