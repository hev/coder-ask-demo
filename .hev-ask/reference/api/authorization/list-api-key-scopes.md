---
id: "reference/api/authorization#list-api-key-scopes"
title: "Authorization"
heading: "List API key scopes"
group: "Reference"
order: 1170
url: "/docs/reference/api/authorization#list-api-key-scopes"
anchor: "list-api-key-scopes"
terms: ["list","scopes","documents","endpoint","lists","available","example","request","curl","http","coder","server","8080","auth","accept","application","json","external","section","tools","ietf","codersdk","externalapikeyscopes","code","samples","responses","response","status","meaning","description","schema"]
hash: "23a9f7c62777b1072e4c7f76650a77652e800881a777a080325c29c0bb1d7f7e"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/auth/scopes \\\n  -H 'Accept: application/json'","chunkId":"reference/api/authorization#list-api-key-scopes"},{"kind":"code","literal":"{\n  \"external\": [\n    \"all\"\n  ]\n}","chunkId":"reference/api/authorization#list-api-key-scopes"},{"kind":"code","literal":"GET /api/v2/auth/scopes","chunkId":"reference/api/authorization#list-api-key-scopes"},{"kind":"value","literal":"section-6","chunkId":"reference/api/authorization#list-api-key-scopes"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/authorization#list-api-key-scopes"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/authorization#list-api-key-scopes"},{"kind":"value","literal":"codersdk.ExternalAPIKeyScopes","chunkId":"reference/api/authorization#list-api-key-scopes"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/authorization#list-api-key-scopes"}]
sources: [{"chunkId":"reference/api/authorization#list-api-key-scopes","url":"/docs/reference/api/authorization#list-api-key-scopes","anchor":"list-api-key-scopes"}]
---

Documents the endpoint that lists the available API key scopes.
