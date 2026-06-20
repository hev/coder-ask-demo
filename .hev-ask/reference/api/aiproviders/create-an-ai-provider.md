---
id: "reference/api/aiproviders#create-an-ai-provider"
title: "AI Providers"
heading: "Create an AI provider"
group: "Reference"
order: 1155
url: "/docs/reference/api/aiproviders#create-an-ai-provider"
anchor: "create-an-ai-provider"
terms: ["create","provider","documents","endpoint","creates","configuration","accepting","type","base","display","name","keys","settings","example","request","curl","post","http","coder","server","8080","providers","content","application","json","accept","session","token","string","enabled","true","openai","body","section","codersdk","createaiproviderrequest","tools","ietf","aiprovider","code"]
hash: "def7c659ea362b4c684af306ec1fca3a64ffa40ec7a03eeab796baf422f748b7"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/ai/providers \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/aiproviders#create-an-ai-provider"},{"kind":"code","literal":"{\n  \"api_keys\": [\n    \"string\"\n  ],\n  \"base_url\": \"string\",\n  \"display_name\": \"string\",\n  \"enabled\": true,\n  \"name\": \"string\",\n  \"settings\": {},\n  \"type\": \"openai\"\n}","chunkId":"reference/api/aiproviders#create-an-ai-provider"},{"kind":"code","literal":"POST /api/v2/ai/providers","chunkId":"reference/api/aiproviders#create-an-ai-provider"},{"kind":"code","literal":"body","chunkId":"reference/api/aiproviders#create-an-ai-provider"},{"kind":"value","literal":"section-6","chunkId":"reference/api/aiproviders#create-an-ai-provider"},{"kind":"value","literal":"codersdk.CreateAIProviderRequest","chunkId":"reference/api/aiproviders#create-an-ai-provider"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/aiproviders#create-an-ai-provider"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/aiproviders#create-an-ai-provider"},{"kind":"value","literal":"codersdk.AIProvider","chunkId":"reference/api/aiproviders#create-an-ai-provider"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/aiproviders#create-an-ai-provider"}]
sources: [{"chunkId":"reference/api/aiproviders#create-an-ai-provider","url":"/docs/reference/api/aiproviders#create-an-ai-provider","anchor":"create-an-ai-provider"}]
---

Documents the endpoint that creates an AI provider configuration, accepting its type, base URL, display name, API keys, and settings.
