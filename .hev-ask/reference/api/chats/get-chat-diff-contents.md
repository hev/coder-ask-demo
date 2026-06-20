---
id: "reference/api/chats#get-chat-diff-contents"
title: "Chats"
heading: "Get chat diff contents"
group: "Reference"
order: 1192
url: "/docs/reference/api/chats#get-chat-diff-contents"
anchor: "get-chat-diff-contents"
terms: ["chat","diff","contents","returns","associated","reflecting","code","changes","agent","made","workspace","example","request","curl","http","coder","server","8080","experimental","chats","accept","application","json","session","token","branch","string","efc9fe20","a1e5","4a8c","9c48","f1b30c1e4f86","provider","pull","remote","origin","section","tools","ietf","codersdk"]
hash: "8b02623337811f4003464e05c891cdd1e9e48e1e630349d581cb3f1a6c3cb66c"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/experimental/chats/{chat}/diff \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/chats#get-chat-diff-contents"},{"kind":"code","literal":"{\n  \"branch\": \"string\",\n  \"chat_id\": \"efc9fe20-a1e5-4a8c-9c48-f1b30c1e4f86\",\n  \"diff\": \"string\",\n  \"provider\": \"string\",\n  \"pull_request_url\": \"string\",\n  \"remote_origin\": \"string\"\n}","chunkId":"reference/api/chats#get-chat-diff-contents"},{"kind":"code","literal":"GET /api/experimental/chats/{chat}/diff","chunkId":"reference/api/chats#get-chat-diff-contents"},{"kind":"code","literal":"chat","chunkId":"reference/api/chats#get-chat-diff-contents"},{"kind":"value","literal":"section-6","chunkId":"reference/api/chats#get-chat-diff-contents"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/chats#get-chat-diff-contents"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/chats#get-chat-diff-contents"},{"kind":"value","literal":"codersdk.ChatDiffContents","chunkId":"reference/api/chats#get-chat-diff-contents"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/chats#get-chat-diff-contents"}]
sources: [{"chunkId":"reference/api/chats#get-chat-diff-contents","url":"/docs/reference/api/chats#get-chat-diff-contents","anchor":"get-chat-diff-contents"}]
---

Returns the git diff contents associated with a chat, reflecting code changes the agent has made in the workspace.
