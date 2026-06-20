---
id: "reference/api/general#get-token-config"
title: "General"
heading: "Get token config"
group: "Reference"
order: 1308
url: "/docs/reference/api/general#get-token-config"
anchor: "get-token-config"
terms: ["token","config","returns","configuration","user","notably","maximum","allowed","lifetime","example","request","curl","http","coder","server","8080","users","keys","tokens","tokenconfig","accept","application","json","session","section","tools","ietf","codersdk","code","samples","apikey","parameters","name","type","required","description","path","string","true","responses"]
hash: "5062c7a2468300327f251fcd0daad2d44e3f4a7ec548ad0691a9189d3ba0dcd4"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/{user}/keys/tokens/tokenconfig \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/general#get-token-config"},{"kind":"code","literal":"{\n  \"max_token_lifetime\": 0\n}","chunkId":"reference/api/general#get-token-config"},{"kind":"code","literal":"GET /api/v2/users/{user}/keys/tokens/tokenconfig","chunkId":"reference/api/general#get-token-config"},{"kind":"code","literal":"user","chunkId":"reference/api/general#get-token-config"},{"kind":"value","literal":"section-6","chunkId":"reference/api/general#get-token-config"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/general#get-token-config"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/general#get-token-config"},{"kind":"value","literal":"codersdk.TokenConfig","chunkId":"reference/api/general#get-token-config"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/general#get-token-config"}]
sources: [{"chunkId":"reference/api/general#get-token-config","url":"/docs/reference/api/general#get-token-config","anchor":"get-token-config"}]
---

Returns token configuration for a user, notably the maximum allowed token lifetime.
