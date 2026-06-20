---
id: "reference/api/aibridge#list-ai-bridge-sessions"
title: "AI Bridge"
heading: "List AI Bridge sessions"
group: "Reference"
order: 1153
url: "/docs/reference/api/aibridge#list-ai-bridge-sessions"
anchor: "list-ai-bridge-sessions"
terms: ["list","bridge","sessions","documents","endpoint","lists","search","pagination","returning","session","initiator","models","providers","thread","count","token","usage","summary","example","request","curl","http","coder","server","8080","aibridge","accept","application","json","value","limit","after","offset","section","tools","ietf","codersdk","aibridgelistsessionsresponse","code","samples"]
hash: "0d7985a0d31f30602e471be17e34d26b46f332457ca004ba5293246c2dbc387a"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/aibridge/sessions \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/aibridge#list-ai-bridge-sessions"},{"kind":"code","literal":"GET /api/v2/aibridge/sessions","chunkId":"reference/api/aibridge#list-ai-bridge-sessions"},{"kind":"code","literal":"key:value","chunkId":"reference/api/aibridge#list-ai-bridge-sessions"},{"kind":"code","literal":"limit","chunkId":"reference/api/aibridge#list-ai-bridge-sessions"},{"kind":"code","literal":"after_session_id","chunkId":"reference/api/aibridge#list-ai-bridge-sessions"},{"kind":"code","literal":"offset","chunkId":"reference/api/aibridge#list-ai-bridge-sessions"},{"kind":"value","literal":"section-6","chunkId":"reference/api/aibridge#list-ai-bridge-sessions"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/aibridge#list-ai-bridge-sessions"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/aibridge#list-ai-bridge-sessions"},{"kind":"value","literal":"codersdk.AIBridgeListSessionsResponse","chunkId":"reference/api/aibridge#list-ai-bridge-sessions"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/aibridge#list-ai-bridge-sessions"}]
sources: [{"chunkId":"reference/api/aibridge#list-ai-bridge-sessions","url":"/docs/reference/api/aibridge#list-ai-bridge-sessions","anchor":"list-ai-bridge-sessions"}]
---

Documents the endpoint that lists AI Bridge sessions with search and pagination, returning each session's initiator, models, providers, thread count, and token usage summary.
