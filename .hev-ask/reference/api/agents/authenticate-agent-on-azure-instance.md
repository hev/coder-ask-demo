---
id: "reference/api/agents#authenticate-agent-on-azure-instance"
title: "Agents"
heading: "Authenticate agent on Azure instance"
group: "Reference"
order: 1126
url: "/docs/reference/api/agents#authenticate-agent-on-azure-instance"
anchor: "authenticate-agent-on-azure-instance"
terms: ["authenticate","agent","azure","instance","documents","endpoint","authenticates","workspace","identity","token","returning","session","optional","name","disambiguate","multiple","agents","example","request","curl","post","http","coder","server","8080","workspaceagents","content","type","application","json","accept","string","encoding","signature","body","section","agentsdk","azureinstanceidentitytoken","tools","ietf"]
hash: "bba999093494c2ca1317b75f1e3f300b78c1395ae802ac4c6644a2b376782c05"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/workspaceagents/azure-instance-identity \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/agents#authenticate-agent-on-azure-instance"},{"kind":"code","literal":"{\n  \"agent_name\": \"string\",\n  \"encoding\": \"string\",\n  \"signature\": \"string\"\n}","chunkId":"reference/api/agents#authenticate-agent-on-azure-instance"},{"kind":"code","literal":"{\n  \"session_token\": \"string\"\n}","chunkId":"reference/api/agents#authenticate-agent-on-azure-instance"},{"kind":"code","literal":"POST /api/v2/workspaceagents/azure-instance-identity","chunkId":"reference/api/agents#authenticate-agent-on-azure-instance"},{"kind":"code","literal":"body","chunkId":"reference/api/agents#authenticate-agent-on-azure-instance"},{"kind":"value","literal":"section-6","chunkId":"reference/api/agents#authenticate-agent-on-azure-instance"},{"kind":"value","literal":"agentsdk.AzureInstanceIdentityToken","chunkId":"reference/api/agents#authenticate-agent-on-azure-instance"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/agents#authenticate-agent-on-azure-instance"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/agents#authenticate-agent-on-azure-instance"},{"kind":"value","literal":"agentsdk.AuthenticateResponse","chunkId":"reference/api/agents#authenticate-agent-on-azure-instance"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/agents#authenticate-agent-on-azure-instance"}]
sources: [{"chunkId":"reference/api/agents#authenticate-agent-on-azure-instance","url":"/docs/reference/api/agents#authenticate-agent-on-azure-instance","anchor":"authenticate-agent-on-azure-instance"}]
---

Documents the endpoint that authenticates a workspace agent using an Azure instance identity token, returning a session token, with an optional agent name to disambiguate multiple agents on one instance.
