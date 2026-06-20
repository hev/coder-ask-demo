---
id: "reference/api/chats#get-chat-file"
title: "Chats"
heading: "Get chat file"
group: "Reference"
order: 1193
url: "/docs/reference/api/chats#get-chat-file"
anchor: "get-chat-file"
terms: ["chat","file","downloads","attached","produced","within","identified","references","example","request","curl","http","coder","server","8080","experimental","chats","files","session","token","section","tools","ietf","code","samples","apikey","endpoint","subject","change","parameters","name","type","required","description","path","string","uuid","true","responses","status"]
hash: "97a87b996750aa95a2e824dbb0ca162037ab7f2955f1e91fea6b2d1422095732"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/experimental/chats/files/{file} \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/chats#get-chat-file"},{"kind":"code","literal":"GET /api/experimental/chats/files/{file}","chunkId":"reference/api/chats#get-chat-file"},{"kind":"code","literal":"file","chunkId":"reference/api/chats#get-chat-file"},{"kind":"value","literal":"section-6","chunkId":"reference/api/chats#get-chat-file"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/chats#get-chat-file"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/chats#get-chat-file"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/chats#get-chat-file"}]
sources: [{"chunkId":"reference/api/chats#get-chat-file","url":"/docs/reference/api/chats#get-chat-file","anchor":"get-chat-file"}]
---

Downloads a file that was attached to or produced within a chat, identified by chat and file references.
