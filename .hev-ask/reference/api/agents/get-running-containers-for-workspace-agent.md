---
id: "reference/api/agents#get-running-containers-for-workspace-agent"
title: "Agents"
heading: "Get running containers for workspace agent"
group: "Reference"
order: 1134
url: "/docs/reference/api/agents#get-running-containers-for-workspace-agent"
anchor: "get-running-containers-for-workspace-agent"
terms: ["running","containers","workspace","agent","documents","endpoint","lists","devcontainers","filtered","label","example","request","curl","http","coder","server","8080","workspaceagents","workspaceagent","string","accept","application","json","session","token","section","tools","ietf","codersdk","workspaceagentlistcontainersresponse","code","samples","apikey","parameters","name","type","required","description","path","uuid"]
hash: "0afd36c93376185cb81fc9c0efd0f2864119bafdf7900bb4708bd11ac85c8192"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaceagents/{workspaceagent}/containers?label=string \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/agents#get-running-containers-for-workspace-agent"},{"kind":"code","literal":"GET /api/v2/workspaceagents/{workspaceagent}/containers","chunkId":"reference/api/agents#get-running-containers-for-workspace-agent"},{"kind":"code","literal":"workspaceagent","chunkId":"reference/api/agents#get-running-containers-for-workspace-agent"},{"kind":"code","literal":"label","chunkId":"reference/api/agents#get-running-containers-for-workspace-agent"},{"kind":"value","literal":"section-6","chunkId":"reference/api/agents#get-running-containers-for-workspace-agent"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/agents#get-running-containers-for-workspace-agent"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/agents#get-running-containers-for-workspace-agent"},{"kind":"value","literal":"codersdk.WorkspaceAgentListContainersResponse","chunkId":"reference/api/agents#get-running-containers-for-workspace-agent"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/agents#get-running-containers-for-workspace-agent"}]
sources: [{"chunkId":"reference/api/agents#get-running-containers-for-workspace-agent","url":"/docs/reference/api/agents#get-running-containers-for-workspace-agent","anchor":"get-running-containers-for-workspace-agent"}]
---

Documents the endpoint that lists running containers and devcontainers for a workspace agent, filtered by label.
