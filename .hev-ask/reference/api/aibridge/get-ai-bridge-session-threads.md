---
id: "reference/api/aibridge#get-ai-bridge-session-threads"
title: "AI Bridge"
heading: "Get AI Bridge session threads"
group: "Reference"
order: 1149
url: "/docs/reference/api/aibridge#get-ai-bridge-session-threads"
anchor: "get-ai-bridge-session-threads"
terms: ["bridge","session","threads","documents","endpoint","returns","including","thread","agentic","actions","token","usage","tool","calls","pagination","cursors","example","request","curl","http","coder","server","8080","aibridge","sessions","accept","application","json","after","before","limit","section","tools","ietf","codersdk","aibridgesessionthreadsresponse","code","samples","sessionid","apikey"]
hash: "2e1fb8d29ba1a6dceb1f7c2b829f509e0291e486ae35a689cf0c2526087d4b4d"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/aibridge/sessions/{session_id} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/aibridge#get-ai-bridge-session-threads"},{"kind":"code","literal":"GET /api/v2/aibridge/sessions/{session_id}","chunkId":"reference/api/aibridge#get-ai-bridge-session-threads"},{"kind":"code","literal":"session_id","chunkId":"reference/api/aibridge#get-ai-bridge-session-threads"},{"kind":"code","literal":"after_id","chunkId":"reference/api/aibridge#get-ai-bridge-session-threads"},{"kind":"code","literal":"before_id","chunkId":"reference/api/aibridge#get-ai-bridge-session-threads"},{"kind":"code","literal":"limit","chunkId":"reference/api/aibridge#get-ai-bridge-session-threads"},{"kind":"value","literal":"section-6","chunkId":"reference/api/aibridge#get-ai-bridge-session-threads"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/aibridge#get-ai-bridge-session-threads"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/aibridge#get-ai-bridge-session-threads"},{"kind":"value","literal":"codersdk.AIBridgeSessionThreadsResponse","chunkId":"reference/api/aibridge#get-ai-bridge-session-threads"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/aibridge#get-ai-bridge-session-threads"}]
sources: [{"chunkId":"reference/api/aibridge#get-ai-bridge-session-threads","url":"/docs/reference/api/aibridge#get-ai-bridge-session-threads","anchor":"get-ai-bridge-session-threads"}]
---

Documents the endpoint that returns the threads of an AI Bridge session, including per-thread agentic actions, token usage, and tool calls, with pagination cursors.
