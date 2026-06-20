---
id: "reference/api/aiproviders#update-an-ai-provider"
title: "AI Providers"
heading: "Update an AI provider"
group: "Reference"
order: 1159
url: "/docs/reference/api/aiproviders#update-an-ai-provider"
anchor: "update-an-ai-provider"
terms: ["update","provider","documents","endpoint","updates","configuration","name","accepting","keys","base","display","enabled","state","settings","example","request","curl","patch","http","coder","server","8080","providers","idorname","content","type","application","json","accept","session","token","string","497f6eca","6276","4993","bfeb","53cbbbba6f08","true","body","section"]
hash: "e62a940c4a0eef87b13f16d3318cecb46885cdde32464fde67caac6cdc820de2"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/ai/providers/{idOrName} \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/aiproviders#update-an-ai-provider"},{"kind":"code","literal":"{\n  \"api_keys\": [\n    {\n      \"api_key\": \"string\",\n      \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\"\n    }\n  ],\n  \"base_url\": \"string\",\n  \"display_name\": \"string\",\n  \"enabled\": true,\n  \"settings\": {}\n}","chunkId":"reference/api/aiproviders#update-an-ai-provider"},{"kind":"code","literal":"PATCH /api/v2/ai/providers/{idOrName}","chunkId":"reference/api/aiproviders#update-an-ai-provider"},{"kind":"code","literal":"idOrName","chunkId":"reference/api/aiproviders#update-an-ai-provider"},{"kind":"code","literal":"body","chunkId":"reference/api/aiproviders#update-an-ai-provider"},{"kind":"value","literal":"section-6","chunkId":"reference/api/aiproviders#update-an-ai-provider"},{"kind":"value","literal":"codersdk.UpdateAIProviderRequest","chunkId":"reference/api/aiproviders#update-an-ai-provider"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/aiproviders#update-an-ai-provider"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/aiproviders#update-an-ai-provider"},{"kind":"value","literal":"codersdk.AIProvider","chunkId":"reference/api/aiproviders#update-an-ai-provider"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/aiproviders#update-an-ai-provider"}]
sources: [{"chunkId":"reference/api/aiproviders#update-an-ai-provider","url":"/docs/reference/api/aiproviders#update-an-ai-provider","anchor":"update-an-ai-provider"}]
---

Documents the endpoint that updates an AI provider configuration by ID or name, accepting new API keys, base URL, display name, enabled state, and settings.
