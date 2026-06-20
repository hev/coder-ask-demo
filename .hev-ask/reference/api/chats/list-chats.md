---
id: "reference/api/chats#list-chats"
title: "Chats"
heading: "List chats"
group: "Reference"
order: 1198
url: "/docs/reference/api/chats#list-chats"
anchor: "list-chats"
terms: ["list","chats","lists","visible","authenticated","user","example","request","curl","http","coder","server","8080","experimental","accept","application","json","session","token","label","array","item","agent","archived","build","children","client","type","created","diff","status","additions","approved","author","avatar","login","base","branch","changed","files"]
hash: "61ae94f11704eb0290aea401f29ef5bfe5c640a31acf5cd85384050cc00a2d96"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/experimental/chats \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"GET /api/experimental/chats","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"label","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"[array item]","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"» agent_id","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"» archived","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"» build_id","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"» children","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"» client_type","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"» created_at","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"» diff_status","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"»» additions","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"»» approved","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"»» author_avatar_url","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"»» author_login","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"»» base_branch","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"»» changed_files","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"»» changes_requested","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"»» chat_id","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"»» commits","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"»» deletions","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"»» head_branch","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"»» pr_number","chunkId":"reference/api/chats#list-chats"},{"kind":"code","literal":"»» pull_request_draft","chunkId":"reference/api/chats#list-chats"}]
sources: [{"chunkId":"reference/api/chats#list-chats","url":"/docs/reference/api/chats#list-chats","anchor":"list-chats"}]
---

Lists the chats visible to the authenticated user.
