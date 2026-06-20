---
id: "reference/api/aiproviders#delete-an-ai-provider"
title: "AI Providers"
heading: "Delete an AI provider"
group: "Reference"
order: 1156
url: "/docs/reference/api/aiproviders#delete-an-ai-provider"
anchor: "delete-an-ai-provider"
terms: ["delete","provider","documents","endpoint","deletes","name","example","request","curl","http","coder","server","8080","providers","idorname","session","token","section","tools","ietf","code","samples","apikey","parameters","type","required","description","path","string","true","responses","status","meaning","schema","content","perform","operation","must","authenticated","learn"]
hash: "9d3722376aa45bb59e41a1cd284ce588ed770cb10853a24c67c8f4991fcd3a90"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/ai/providers/{idOrName} \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/aiproviders#delete-an-ai-provider"},{"kind":"code","literal":"DELETE /api/v2/ai/providers/{idOrName}","chunkId":"reference/api/aiproviders#delete-an-ai-provider"},{"kind":"code","literal":"idOrName","chunkId":"reference/api/aiproviders#delete-an-ai-provider"},{"kind":"value","literal":"section-6","chunkId":"reference/api/aiproviders#delete-an-ai-provider"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/aiproviders#delete-an-ai-provider"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/aiproviders#delete-an-ai-provider"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/aiproviders#delete-an-ai-provider"}]
sources: [{"chunkId":"reference/api/aiproviders#delete-an-ai-provider","url":"/docs/reference/api/aiproviders#delete-an-ai-provider","anchor":"delete-an-ai-provider"}]
---

Documents the endpoint that deletes an AI provider by ID or name.
