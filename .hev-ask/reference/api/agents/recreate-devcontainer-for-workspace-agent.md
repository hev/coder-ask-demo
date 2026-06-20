---
id: "reference/api/agents#recreate-devcontainer-for-workspace-agent"
title: "Agents"
heading: "Recreate devcontainer for workspace agent"
group: "Reference"
order: 1143
url: "/docs/reference/api/agents#recreate-devcontainer-for-workspace-agent"
anchor: "recreate-devcontainer-for-workspace-agent"
terms: ["recreate","devcontainer","workspace","agent","documents","endpoint","recreates","belonging","example","request","curl","post","http","coder","server","8080","workspaceagents","workspaceagent","containers","devcontainers","accept","application","json","session","token","detail","string","message","validations","field","section","tools","ietf","codersdk","response","code","samples","apikey","parameters","name"]
hash: "0613176ec06ed39f4fd2c221bfe052738a6f4a16df6e8da64d06848ec9cb407b"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/workspaceagents/{workspaceagent}/containers/devcontainers/{devcontainer}/recreate \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/agents#recreate-devcontainer-for-workspace-agent"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/agents#recreate-devcontainer-for-workspace-agent"},{"kind":"code","literal":"POST /api/v2/workspaceagents/{workspaceagent}/containers/devcontainers/{devcontainer}/recreate","chunkId":"reference/api/agents#recreate-devcontainer-for-workspace-agent"},{"kind":"code","literal":"workspaceagent","chunkId":"reference/api/agents#recreate-devcontainer-for-workspace-agent"},{"kind":"code","literal":"devcontainer","chunkId":"reference/api/agents#recreate-devcontainer-for-workspace-agent"},{"kind":"value","literal":"section-6","chunkId":"reference/api/agents#recreate-devcontainer-for-workspace-agent"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/agents#recreate-devcontainer-for-workspace-agent"},{"kind":"value","literal":"section-6.3.3","chunkId":"reference/api/agents#recreate-devcontainer-for-workspace-agent"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/agents#recreate-devcontainer-for-workspace-agent"},{"kind":"value","literal":"6.3.3","chunkId":"reference/api/agents#recreate-devcontainer-for-workspace-agent"}]
sources: [{"chunkId":"reference/api/agents#recreate-devcontainer-for-workspace-agent","url":"/docs/reference/api/agents#recreate-devcontainer-for-workspace-agent","anchor":"recreate-devcontainer-for-workspace-agent"}]
---

Documents the endpoint that recreates a devcontainer belonging to a workspace agent.
