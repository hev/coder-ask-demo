---
id: "reference/api/portsharing#delete-workspace-agent-port-share"
title: "PortSharing"
heading: "Delete workspace agent port share"
group: "Reference"
order: 1361
url: "/docs/reference/api/portsharing#delete-workspace-agent-port-share"
anchor: "delete-workspace-agent-port-share"
terms: ["delete","workspace","agent","port","share","removes","shared","identified","name","example","request","curl","http","coder","server","8080","workspaces","content","type","application","json","session","token","string","body","section","codersdk","deleteworkspaceagentportsharerequest","tools","ietf","code","samples","apikey","parameter","agentname","parameters","required","description","path","uuid"]
hash: "d25a32ebe6ff0db0ddf8a1c84f798aad382d979f53468a73fd46113e8803d59a"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/workspaces/{workspace}/port-share \\\n  -H 'Content-Type: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/portsharing#delete-workspace-agent-port-share"},{"kind":"code","literal":"{\n  \"agent_name\": \"string\",\n  \"port\": 0\n}","chunkId":"reference/api/portsharing#delete-workspace-agent-port-share"},{"kind":"code","literal":"DELETE /api/v2/workspaces/{workspace}/port-share","chunkId":"reference/api/portsharing#delete-workspace-agent-port-share"},{"kind":"code","literal":"workspace","chunkId":"reference/api/portsharing#delete-workspace-agent-port-share"},{"kind":"code","literal":"body","chunkId":"reference/api/portsharing#delete-workspace-agent-port-share"},{"kind":"value","literal":"section-6","chunkId":"reference/api/portsharing#delete-workspace-agent-port-share"},{"kind":"value","literal":"codersdk.DeleteWorkspaceAgentPortShareRequest","chunkId":"reference/api/portsharing#delete-workspace-agent-port-share"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/portsharing#delete-workspace-agent-port-share"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/portsharing#delete-workspace-agent-port-share"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/portsharing#delete-workspace-agent-port-share"}]
sources: [{"chunkId":"reference/api/portsharing#delete-workspace-agent-port-share","url":"/docs/reference/api/portsharing#delete-workspace-agent-port-share","anchor":"delete-workspace-agent-port-share"}]
---

Removes a shared port for a workspace agent identified by agent name and port.
