---
id: "reference/api/users#create-token-api-key"
title: "Users"
heading: "Create token API key"
group: "Reference"
order: 1966
url: "/docs/reference/api/users#create-token-api-key"
anchor: "create-token-api-key"
terms: ["create","token","creates","named","long","lived","user","example","request","curl","post","http","coder","server","8080","users","keys","tokens","content","type","application","json","accept","session","allow","list","string","lifetime","scope","scopes","name","body","section","codersdk","createtokenrequest","tools","ietf","generateapikeyresponse","code","samples"]
hash: "a73330a2b42f2baad12dd5289d8d5a64d75f471fbca97b449a05ff9c143a5d1a"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/users/{user}/keys/tokens \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#create-token-api-key"},{"kind":"code","literal":"{\n  \"allow_list\": [\n    {\n      \"id\": \"string\",\n      \"type\": \"*\"\n    }\n  ],\n  \"lifetime\": 0,\n  \"scope\": \"all\",\n  \"scopes\": [\n    \"all\"\n  ],\n  \"token_name\": \"string\"\n}","chunkId":"reference/api/users#create-token-api-key"},{"kind":"code","literal":"{\n  \"key\": \"string\"\n}","chunkId":"reference/api/users#create-token-api-key"},{"kind":"code","literal":"POST /api/v2/users/{user}/keys/tokens","chunkId":"reference/api/users#create-token-api-key"},{"kind":"code","literal":"user","chunkId":"reference/api/users#create-token-api-key"},{"kind":"code","literal":"body","chunkId":"reference/api/users#create-token-api-key"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#create-token-api-key"},{"kind":"value","literal":"codersdk.CreateTokenRequest","chunkId":"reference/api/users#create-token-api-key"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#create-token-api-key"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/users#create-token-api-key"},{"kind":"value","literal":"codersdk.GenerateAPIKeyResponse","chunkId":"reference/api/users#create-token-api-key"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/users#create-token-api-key"}]
sources: [{"chunkId":"reference/api/users#create-token-api-key","url":"/docs/reference/api/users#create-token-api-key","anchor":"create-token-api-key"}]
---

Creates a named, long-lived API token for a user.
