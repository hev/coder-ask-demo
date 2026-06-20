---
id: "reference/api/aibridge#list-ai-bridge-models"
title: "AI Bridge"
heading: "List AI Bridge models"
group: "Reference"
order: 1152
url: "/docs/reference/api/aibridge#list-ai-bridge-models"
anchor: "list-ai-bridge-models"
terms: ["list","bridge","models","documents","endpoint","lists","seen","example","request","curl","http","coder","server","8080","aibridge","accept","application","json","session","token","string","section","tools","ietf","code","samples","apikey","responses","response","status","meaning","description","schema","array","perform","operation","must","authenticated","learn","more"]
hash: "382317597a10aa18075b4ec6f75d86781030b0a3702be9d5132aa9e7e9931f74"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/aibridge/models \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/aibridge#list-ai-bridge-models"},{"kind":"code","literal":"[\n  \"string\"\n]","chunkId":"reference/api/aibridge#list-ai-bridge-models"},{"kind":"code","literal":"GET /api/v2/aibridge/models","chunkId":"reference/api/aibridge#list-ai-bridge-models"},{"kind":"value","literal":"section-6","chunkId":"reference/api/aibridge#list-ai-bridge-models"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/aibridge#list-ai-bridge-models"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/aibridge#list-ai-bridge-models"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/aibridge#list-ai-bridge-models"}]
sources: [{"chunkId":"reference/api/aibridge#list-ai-bridge-models","url":"/docs/reference/api/aibridge#list-ai-bridge-models","anchor":"list-ai-bridge-models"}]
---

Documents the endpoint that lists the AI models seen by AI Bridge.
