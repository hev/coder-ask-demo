---
id: "reference/api/portsharing#get-workspace-agent-port-shares"
title: "PortSharing"
heading: "Get workspace agent port shares"
group: "Reference"
order: 1362
url: "/docs/reference/api/portsharing#get-workspace-agent-port-shares"
anchor: "get-workspace-agent-port-shares"
terms: ["workspace","agent","port","shares","lists","shared","ports","including","their","protocol","share","level","example","request","curl","http","coder","server","8080","workspaces","accept","application","json","session","token","name","string","owner","0967198e","ec7b","4c6b","b4d3","f71244cadbe9","section","tools","ietf","codersdk","workspaceagentportshares","code","samples"]
hash: "4a769fdb9c4e0223516807bcea9d2a42acf5f7b19490fe5d5307b9df01323e48"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaces/{workspace}/port-share \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/portsharing#get-workspace-agent-port-shares"},{"kind":"code","literal":"{\n  \"shares\": [\n    {\n      \"agent_name\": \"string\",\n      \"port\": 0,\n      \"protocol\": \"http\",\n      \"share_level\": \"owner\",\n      \"workspace_id\": \"0967198e-ec7b-4c6b-b4d3-f71244cadbe9\"\n    }\n  ]\n}","chunkId":"reference/api/portsharing#get-workspace-agent-port-shares"},{"kind":"code","literal":"GET /api/v2/workspaces/{workspace}/port-share","chunkId":"reference/api/portsharing#get-workspace-agent-port-shares"},{"kind":"code","literal":"workspace","chunkId":"reference/api/portsharing#get-workspace-agent-port-shares"},{"kind":"value","literal":"section-6","chunkId":"reference/api/portsharing#get-workspace-agent-port-shares"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/portsharing#get-workspace-agent-port-shares"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/portsharing#get-workspace-agent-port-shares"},{"kind":"value","literal":"codersdk.WorkspaceAgentPortShares","chunkId":"reference/api/portsharing#get-workspace-agent-port-shares"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/portsharing#get-workspace-agent-port-shares"}]
sources: [{"chunkId":"reference/api/portsharing#get-workspace-agent-port-shares","url":"/docs/reference/api/portsharing#get-workspace-agent-port-shares","anchor":"get-workspace-agent-port-shares"}]
---

Lists the shared ports for a workspace, including their protocol and share level.
