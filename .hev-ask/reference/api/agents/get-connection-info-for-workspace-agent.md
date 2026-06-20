---
id: "reference/api/agents#get-connection-info-for-workspace-agent"
title: "Agents"
heading: "Get connection info for workspace agent"
group: "Reference"
order: 1130
url: "/docs/reference/api/agents#get-connection-info-for-workspace-agent"
anchor: "get-connection-info-for-workspace-agent"
terms: ["connection","info","workspace","agent","documents","endpoint","returns","information","including","derp","direct","settings","example","request","curl","http","coder","server","8080","workspaceagents","workspaceagent","accept","application","json","session","token","section","tools","ietf","workspacesdk","agentconnectioninfo","code","samples","apikey","parameters","name","type","required","description","path"]
hash: "d807f7a0fdcb8e3a5e4c828a1bfd96c906234f33555dfc53170a432cc2323e53"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaceagents/{workspaceagent}/connection \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/agents#get-connection-info-for-workspace-agent"},{"kind":"code","literal":"GET /api/v2/workspaceagents/{workspaceagent}/connection","chunkId":"reference/api/agents#get-connection-info-for-workspace-agent"},{"kind":"code","literal":"workspaceagent","chunkId":"reference/api/agents#get-connection-info-for-workspace-agent"},{"kind":"value","literal":"section-6","chunkId":"reference/api/agents#get-connection-info-for-workspace-agent"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/agents#get-connection-info-for-workspace-agent"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/agents#get-connection-info-for-workspace-agent"},{"kind":"value","literal":"workspacesdk.AgentConnectionInfo","chunkId":"reference/api/agents#get-connection-info-for-workspace-agent"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/agents#get-connection-info-for-workspace-agent"}]
sources: [{"chunkId":"reference/api/agents#get-connection-info-for-workspace-agent","url":"/docs/reference/api/agents#get-connection-info-for-workspace-agent","anchor":"get-connection-info-for-workspace-agent"}]
---

Documents the endpoint that returns connection information for a workspace agent, including the DERP map and direct-connection settings.
