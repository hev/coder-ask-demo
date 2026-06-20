---
id: "reference/api/aiproviders#get-an-ai-provider"
title: "AI Providers"
heading: "Get an AI provider"
group: "Reference"
order: 1157
url: "/docs/reference/api/aiproviders#get-an-ai-provider"
anchor: "get-an-ai-provider"
terms: ["provider","documents","endpoint","returns","single","configuration","name","masked","keys","example","request","curl","http","coder","server","8080","providers","idorname","accept","application","json","session","token","section","tools","ietf","codersdk","aiprovider","code","samples","apikey","parameters","type","required","description","path","string","true","responses","response"]
hash: "0595b34e7f9f7df3914ac2e2199111a5a10ab014ce7be2e4768fccc473cb4c0a"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/ai/providers/{idOrName} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/aiproviders#get-an-ai-provider"},{"kind":"code","literal":"GET /api/v2/ai/providers/{idOrName}","chunkId":"reference/api/aiproviders#get-an-ai-provider"},{"kind":"code","literal":"idOrName","chunkId":"reference/api/aiproviders#get-an-ai-provider"},{"kind":"value","literal":"section-6","chunkId":"reference/api/aiproviders#get-an-ai-provider"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/aiproviders#get-an-ai-provider"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/aiproviders#get-an-ai-provider"},{"kind":"value","literal":"codersdk.AIProvider","chunkId":"reference/api/aiproviders#get-an-ai-provider"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/aiproviders#get-an-ai-provider"}]
sources: [{"chunkId":"reference/api/aiproviders#get-an-ai-provider","url":"/docs/reference/api/aiproviders#get-an-ai-provider","anchor":"get-an-ai-provider"}]
---

Documents the endpoint that returns a single AI provider configuration by ID or name, with masked API keys.
