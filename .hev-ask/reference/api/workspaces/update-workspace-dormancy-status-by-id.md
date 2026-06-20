---
id: "reference/api/workspaces#update-workspace-dormancy-status-by-id"
title: "Workspaces"
heading: "Update workspace dormancy status by id"
group: "Reference"
order: 2015
url: "/docs/reference/api/workspaces#update-workspace-dormancy-status-by-id"
anchor: "update-workspace-dormancy-status-by-id"
terms: ["update","workspace","dormancy","status","sets","example","request","curl","http","coder","server","8080","workspaces","dormant","content","type","application","json","accept","session","token","true","body","section","codersdk","updateworkspacedormancy","tools","ietf","code","samples","apikey","parameter","parameters","name","required","description","path","string","uuid","make"]
hash: "46df0ae84c5db1bb11483adbf134a5487547a0559e630bba3d7af10cc3a37f54"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/workspaces/{workspace}/dormant \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#update-workspace-dormancy-status-by-id"},{"kind":"code","literal":"{\n  \"dormant\": true\n}","chunkId":"reference/api/workspaces#update-workspace-dormancy-status-by-id"},{"kind":"code","literal":"PUT /api/v2/workspaces/{workspace}/dormant","chunkId":"reference/api/workspaces#update-workspace-dormancy-status-by-id"},{"kind":"code","literal":"workspace","chunkId":"reference/api/workspaces#update-workspace-dormancy-status-by-id"},{"kind":"code","literal":"body","chunkId":"reference/api/workspaces#update-workspace-dormancy-status-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#update-workspace-dormancy-status-by-id"},{"kind":"value","literal":"codersdk.UpdateWorkspaceDormancy","chunkId":"reference/api/workspaces#update-workspace-dormancy-status-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#update-workspace-dormancy-status-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/workspaces#update-workspace-dormancy-status-by-id"},{"kind":"value","literal":"codersdk.Workspace","chunkId":"reference/api/workspaces#update-workspace-dormancy-status-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/workspaces#update-workspace-dormancy-status-by-id"}]
sources: [{"chunkId":"reference/api/workspaces#update-workspace-dormancy-status-by-id","url":"/docs/reference/api/workspaces#update-workspace-dormancy-status-by-id","anchor":"update-workspace-dormancy-status-by-id"}]
---

Sets a workspace's dormancy status by its ID.
