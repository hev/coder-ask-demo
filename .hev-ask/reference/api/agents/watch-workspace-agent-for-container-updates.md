---
id: "reference/api/agents#watch-workspace-agent-for-container-updates"
title: "Agents"
heading: "Watch workspace agent for container updates"
group: "Reference"
order: 1147
url: "/docs/reference/api/agents#watch-workspace-agent-for-container-updates"
anchor: "watch-workspace-agent-for-container-updates"
terms: ["watch","workspace","agent","container","updates","documents","endpoint","watches","devcontainer","example","request","curl","http","coder","server","8080","workspaceagents","workspaceagent","containers","accept","application","json","session","token","section","tools","ietf","codersdk","workspaceagentlistcontainersresponse","code","samples","apikey","parameters","name","type","required","description","path","string","uuid"]
hash: "645ed6aced68c6983d4d9455b9d8c1a1712bfd2280720df0989ebc262e24f041"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaceagents/{workspaceagent}/containers/watch \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/agents#watch-workspace-agent-for-container-updates"},{"kind":"code","literal":"GET /api/v2/workspaceagents/{workspaceagent}/containers/watch","chunkId":"reference/api/agents#watch-workspace-agent-for-container-updates"},{"kind":"code","literal":"workspaceagent","chunkId":"reference/api/agents#watch-workspace-agent-for-container-updates"},{"kind":"value","literal":"section-6","chunkId":"reference/api/agents#watch-workspace-agent-for-container-updates"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/agents#watch-workspace-agent-for-container-updates"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/agents#watch-workspace-agent-for-container-updates"},{"kind":"value","literal":"codersdk.WorkspaceAgentListContainersResponse","chunkId":"reference/api/agents#watch-workspace-agent-for-container-updates"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/agents#watch-workspace-agent-for-container-updates"}]
sources: [{"chunkId":"reference/api/agents#watch-workspace-agent-for-container-updates","url":"/docs/reference/api/agents#watch-workspace-agent-for-container-updates","anchor":"watch-workspace-agent-for-container-updates"}]
---

Documents the endpoint that watches a workspace agent for container and devcontainer updates.
