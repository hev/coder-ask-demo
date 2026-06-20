---
id: "reference/api/portsharing#upsert-workspace-agent-port-share"
title: "PortSharing"
heading: "Upsert workspace agent port share"
group: "Reference"
order: 1363
url: "/docs/reference/api/portsharing#upsert-workspace-agent-port-share"
anchor: "upsert-workspace-agent-port-share"
terms: ["upsert","workspace","agent","port","share","creates","updates","shared","setting","protocol","level","example","request","curl","post","http","coder","server","8080","workspaces","content","type","application","json","accept","session","token","name","string","owner","0967198e","ec7b","4c6b","b4d3","f71244cadbe9","body","section","codersdk","upsertworkspaceagentportsharerequest","tools"]
hash: "fd7c92ec78f6e9f341914ea2272f7d0563d20adbf584080b458a81ba6ec20832"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/workspaces/{workspace}/port-share \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/portsharing#upsert-workspace-agent-port-share"},{"kind":"code","literal":"{\n  \"agent_name\": \"string\",\n  \"port\": 0,\n  \"protocol\": \"http\",\n  \"share_level\": \"owner\"\n}","chunkId":"reference/api/portsharing#upsert-workspace-agent-port-share"},{"kind":"code","literal":"{\n  \"agent_name\": \"string\",\n  \"port\": 0,\n  \"protocol\": \"http\",\n  \"share_level\": \"owner\",\n  \"workspace_id\": \"0967198e-ec7b-4c6b-b4d3-f71244cadbe9\"\n}","chunkId":"reference/api/portsharing#upsert-workspace-agent-port-share"},{"kind":"code","literal":"POST /api/v2/workspaces/{workspace}/port-share","chunkId":"reference/api/portsharing#upsert-workspace-agent-port-share"},{"kind":"code","literal":"workspace","chunkId":"reference/api/portsharing#upsert-workspace-agent-port-share"},{"kind":"code","literal":"body","chunkId":"reference/api/portsharing#upsert-workspace-agent-port-share"},{"kind":"value","literal":"section-6","chunkId":"reference/api/portsharing#upsert-workspace-agent-port-share"},{"kind":"value","literal":"codersdk.UpsertWorkspaceAgentPortShareRequest","chunkId":"reference/api/portsharing#upsert-workspace-agent-port-share"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/portsharing#upsert-workspace-agent-port-share"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/portsharing#upsert-workspace-agent-port-share"},{"kind":"value","literal":"codersdk.WorkspaceAgentPortShare","chunkId":"reference/api/portsharing#upsert-workspace-agent-port-share"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/portsharing#upsert-workspace-agent-port-share"}]
sources: [{"chunkId":"reference/api/portsharing#upsert-workspace-agent-port-share","url":"/docs/reference/api/portsharing#upsert-workspace-agent-port-share","anchor":"upsert-workspace-agent-port-share"}]
---

Creates or updates a shared port for a workspace agent, setting its protocol and share level.
