---
id: "reference/api/aibridge#list-ai-bridge-interceptions"
title: "AI Bridge"
heading: "List AI Bridge interceptions"
group: "Reference"
order: 1151
url: "/docs/reference/api/aibridge#list-ai-bridge-interceptions"
anchor: "list-ai-bridge-interceptions"
terms: ["list","bridge","interceptions","documents","endpoint","lists","search","pagination","returning","interception","token","usage","tool","user","prompts","example","request","curl","http","coder","server","8080","aibridge","accept","application","json","session","value","limit","after","offset","section","tools","ietf","codersdk","aibridgelistinterceptionsresponse","code","samples","apikey","parameters"]
hash: "075e8aa9db25f841a9f985764cdc99cf189455bb3bfba9ff130e7f092d5d0c23"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/aibridge/interceptions \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/aibridge#list-ai-bridge-interceptions"},{"kind":"code","literal":"GET /api/v2/aibridge/interceptions","chunkId":"reference/api/aibridge#list-ai-bridge-interceptions"},{"kind":"code","literal":"key:value","chunkId":"reference/api/aibridge#list-ai-bridge-interceptions"},{"kind":"code","literal":"limit","chunkId":"reference/api/aibridge#list-ai-bridge-interceptions"},{"kind":"code","literal":"after_id","chunkId":"reference/api/aibridge#list-ai-bridge-interceptions"},{"kind":"code","literal":"offset","chunkId":"reference/api/aibridge#list-ai-bridge-interceptions"},{"kind":"value","literal":"section-6","chunkId":"reference/api/aibridge#list-ai-bridge-interceptions"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/aibridge#list-ai-bridge-interceptions"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/aibridge#list-ai-bridge-interceptions"},{"kind":"value","literal":"codersdk.AIBridgeListInterceptionsResponse","chunkId":"reference/api/aibridge#list-ai-bridge-interceptions"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/aibridge#list-ai-bridge-interceptions"}]
sources: [{"chunkId":"reference/api/aibridge#list-ai-bridge-interceptions","url":"/docs/reference/api/aibridge#list-ai-bridge-interceptions","anchor":"list-ai-bridge-interceptions"}]
---

Documents the endpoint that lists AI Bridge interceptions with search and pagination, returning per-interception token usage, tool usage, and user prompts.
