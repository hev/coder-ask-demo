---
id: "reference/api/agents#delete-devcontainer-for-workspace-agent"
title: "Agents"
heading: "Delete devcontainer for workspace agent"
group: "Reference"
order: 1129
url: "/docs/reference/api/agents#delete-devcontainer-for-workspace-agent"
anchor: "delete-devcontainer-for-workspace-agent"
terms: ["delete","devcontainer","workspace","agent","documents","endpoint","deletes","belonging","example","request","curl","http","coder","server","8080","workspaceagents","workspaceagent","containers","devcontainers","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","string","uuid","true","responses","status","meaning","schema"]
hash: "83ee4838aeafc9035adc2192fe81774cd97e321bfd5acf57c1236f14837bda71"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/workspaceagents/{workspaceagent}/containers/devcontainers/{devcontainer} \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/agents#delete-devcontainer-for-workspace-agent"},{"kind":"code","literal":"DELETE /api/v2/workspaceagents/{workspaceagent}/containers/devcontainers/{devcontainer}","chunkId":"reference/api/agents#delete-devcontainer-for-workspace-agent"},{"kind":"code","literal":"workspaceagent","chunkId":"reference/api/agents#delete-devcontainer-for-workspace-agent"},{"kind":"code","literal":"devcontainer","chunkId":"reference/api/agents#delete-devcontainer-for-workspace-agent"},{"kind":"value","literal":"section-6","chunkId":"reference/api/agents#delete-devcontainer-for-workspace-agent"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/agents#delete-devcontainer-for-workspace-agent"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/agents#delete-devcontainer-for-workspace-agent"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/agents#delete-devcontainer-for-workspace-agent"}]
sources: [{"chunkId":"reference/api/agents#delete-devcontainer-for-workspace-agent","url":"/docs/reference/api/agents#delete-devcontainer-for-workspace-agent","anchor":"delete-devcontainer-for-workspace-agent"}]
---

Documents the endpoint that deletes a devcontainer belonging to a workspace agent.
