---
id: "reference/api/users#get-api-key-by-id"
title: "Users"
heading: "Get API key by ID"
group: "Reference"
order: 1970
url: "/docs/reference/api/users#get-api-key-by-id"
anchor: "get-api-key-by-id"
terms: ["returns","metadata","user","example","request","curl","http","coder","server","8080","users","keys","keyid","accept","application","json","session","token","section","tools","ietf","codersdk","apikey","code","samples","parameters","name","type","required","description","path","string","true","responses","response","allowlist","createdat","2019","24t14","expiresat"]
hash: "a9ce3284fad941b3f546525db5fe30b00e8cba88121f5ba21dd661edba03230c"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/{user}/keys/{keyid} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#get-api-key-by-id"},{"kind":"code","literal":"GET /api/v2/users/{user}/keys/{keyid}","chunkId":"reference/api/users#get-api-key-by-id"},{"kind":"code","literal":"user","chunkId":"reference/api/users#get-api-key-by-id"},{"kind":"code","literal":"keyid","chunkId":"reference/api/users#get-api-key-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#get-api-key-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#get-api-key-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#get-api-key-by-id"},{"kind":"value","literal":"codersdk.APIKey","chunkId":"reference/api/users#get-api-key-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#get-api-key-by-id"}]
sources: [{"chunkId":"reference/api/users#get-api-key-by-id","url":"/docs/reference/api/users#get-api-key-by-id","anchor":"get-api-key-by-id"}]
---

Returns the metadata of a user's API key by its ID.
