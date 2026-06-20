---
id: "reference/api/chats#update-chat"
title: "Chats"
heading: "Update chat"
group: "Reference"
order: 1202
url: "/docs/reference/api/chats#update-chat"
anchor: "update-chat"
terms: ["update","chat","updates","mutable","properties","such","title","archived","state","example","request","curl","patch","http","coder","server","8080","experimental","chats","content","type","application","json","session","token","true","labels","property1","string","property2","order","plan","mode","workspace","0967198e","ec7b","4c6b","b4d3","f71244cadbe9","body"]
hash: "12f4f4626aba835e6320cad4c0ed6072698ead962f00e966d284e50db3f5c88b"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/experimental/chats/{chat} \\\n  -H 'Content-Type: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/chats#update-chat"},{"kind":"code","literal":"{\n  \"archived\": true,\n  \"labels\": {\n    \"property1\": \"string\",\n    \"property2\": \"string\"\n  },\n  \"pin_order\": 0,\n  \"plan_mode\": \"plan\",\n  \"title\": \"string\",\n  \"workspace_id\": \"0967198e-ec7b-4c6b-b4d3-f71244cadbe9\"\n}","chunkId":"reference/api/chats#update-chat"},{"kind":"code","literal":"PATCH /api/experimental/chats/{chat}","chunkId":"reference/api/chats#update-chat"},{"kind":"code","literal":"chat","chunkId":"reference/api/chats#update-chat"},{"kind":"code","literal":"body","chunkId":"reference/api/chats#update-chat"},{"kind":"value","literal":"section-6","chunkId":"reference/api/chats#update-chat"},{"kind":"value","literal":"codersdk.UpdateChatRequest","chunkId":"reference/api/chats#update-chat"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/chats#update-chat"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/chats#update-chat"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/chats#update-chat"}]
sources: [{"chunkId":"reference/api/chats#update-chat","url":"/docs/reference/api/chats#update-chat","anchor":"update-chat"}]
---

Updates a chat's mutable properties, such as its title or archived state.
