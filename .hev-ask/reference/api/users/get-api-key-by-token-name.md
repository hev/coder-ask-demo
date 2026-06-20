---
id: "reference/api/users#get-api-key-by-token-name"
title: "Users"
heading: "Get API key by token name"
group: "Reference"
order: 1971
url: "/docs/reference/api/users#get-api-key-by-token-name"
anchor: "get-api-key-by-token-name"
terms: ["token","name","returns","user","metadata","looked","example","request","curl","http","coder","server","8080","users","keys","tokens","keyname","accept","application","json","session","section","tools","ietf","codersdk","apikey","code","samples","parameters","type","required","description","path","string","true","responses","response","allowlist","createdat","2019"]
hash: "e2de5a55915519579cfca36ac8d04beec7dc23ab790821c66316ba6083bd8547"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/{user}/keys/tokens/{keyname} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#get-api-key-by-token-name"},{"kind":"code","literal":"GET /api/v2/users/{user}/keys/tokens/{keyname}","chunkId":"reference/api/users#get-api-key-by-token-name"},{"kind":"code","literal":"user","chunkId":"reference/api/users#get-api-key-by-token-name"},{"kind":"code","literal":"keyname","chunkId":"reference/api/users#get-api-key-by-token-name"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#get-api-key-by-token-name"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#get-api-key-by-token-name"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#get-api-key-by-token-name"},{"kind":"value","literal":"codersdk.APIKey","chunkId":"reference/api/users#get-api-key-by-token-name"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#get-api-key-by-token-name"}]
sources: [{"chunkId":"reference/api/users#get-api-key-by-token-name","url":"/docs/reference/api/users#get-api-key-by-token-name","anchor":"get-api-key-by-token-name"}]
---

Returns a user's API key metadata looked up by the token's name.
