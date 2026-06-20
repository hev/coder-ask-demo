---
id: "reference/api/enterprise#get-workspace-external-agent-credentials"
title: "Enterprise"
heading: "Get workspace external agent credentials"
group: "Reference"
order: 1255
url: "/docs/reference/api/enterprise#get-workspace-external-agent-credentials"
anchor: "get-workspace-external-agent-credentials"
terms: ["workspace","external","agent","credentials","returns","command","connecting","example","request","curl","http","coder","server","8080","workspaces","accept","application","json","session","token","string","section","tools","ietf","codersdk","externalagentcredentials","code","samples","apikey","parameters","name","type","required","description","path","uuid","true","responses","response","agenttoken"]
hash: "627d8e2ab4a5d07a5d535e8afa29c5232d06470eb09711471d1c3be40c9e2f26"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaces/{workspace}/external-agent/{agent}/credentials \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-workspace-external-agent-credentials"},{"kind":"code","literal":"{\n  \"agent_token\": \"string\",\n  \"command\": \"string\"\n}","chunkId":"reference/api/enterprise#get-workspace-external-agent-credentials"},{"kind":"code","literal":"GET /api/v2/workspaces/{workspace}/external-agent/{agent}/credentials","chunkId":"reference/api/enterprise#get-workspace-external-agent-credentials"},{"kind":"code","literal":"workspace","chunkId":"reference/api/enterprise#get-workspace-external-agent-credentials"},{"kind":"code","literal":"agent","chunkId":"reference/api/enterprise#get-workspace-external-agent-credentials"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-workspace-external-agent-credentials"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-workspace-external-agent-credentials"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-workspace-external-agent-credentials"},{"kind":"value","literal":"codersdk.ExternalAgentCredentials","chunkId":"reference/api/enterprise#get-workspace-external-agent-credentials"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-workspace-external-agent-credentials"}]
sources: [{"chunkId":"reference/api/enterprise#get-workspace-external-agent-credentials","url":"/docs/reference/api/enterprise#get-workspace-external-agent-credentials","anchor":"get-workspace-external-agent-credentials"}]
---

Returns credentials and a command for connecting an external agent to a workspace.
