---
id: "reference/api/chats#upload-chat-file"
title: "Chats"
heading: "Upload chat file"
group: "Reference"
order: 1203
url: "/docs/reference/api/chats#upload-chat-file"
anchor: "upload-chat-file"
terms: ["upload","chat","file","uploads","agent","context","example","request","curl","post","http","coder","server","8080","experimental","chats","files","organization","497f6eca","6276","4993","bfeb","53cbbbba6f08","accept","application","json","session","token","section","tools","ietf","codersdk","uploadchatfileresponse","code","samples","apikey","endpoint","subject","change","parameters"]
hash: "198d957eeff08efa076205c85ff3685903e6daa6ee9ec682843f0beeaeb467d1"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/experimental/chats/files?organization=497f6eca-6276-4993-bfeb-53cbbbba6f08 \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/chats#upload-chat-file"},{"kind":"code","literal":"{\n  \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\"\n}","chunkId":"reference/api/chats#upload-chat-file"},{"kind":"code","literal":"POST /api/experimental/chats/files","chunkId":"reference/api/chats#upload-chat-file"},{"kind":"code","literal":"organization","chunkId":"reference/api/chats#upload-chat-file"},{"kind":"value","literal":"section-6","chunkId":"reference/api/chats#upload-chat-file"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/chats#upload-chat-file"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/chats#upload-chat-file"},{"kind":"value","literal":"codersdk.UploadChatFileResponse","chunkId":"reference/api/chats#upload-chat-file"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/chats#upload-chat-file"}]
sources: [{"chunkId":"reference/api/chats#upload-chat-file","url":"/docs/reference/api/chats#upload-chat-file","anchor":"upload-chat-file"}]
---

Uploads a file to a chat so the AI agent can use it as context.
