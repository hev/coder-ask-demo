---
id: "reference/api/workspaces#get-workspace-metadata-by-id"
title: "Workspaces"
heading: "Get workspace metadata by ID"
group: "Reference"
order: 2005
url: "/docs/reference/api/workspaces#get-workspace-metadata-by-id"
anchor: "get-workspace-metadata-by-id"
terms: ["workspace","metadata","returns","looked","example","request","curl","http","coder","server","8080","workspaces","accept","application","json","session","token","include","deleted","section","tools","ietf","codersdk","code","samples","apikey","parameters","name","type","required","description","path","string","uuid","true","includedeleted","query","boolean","false","return"]
hash: "3a2097b113332004d4d4063333ba00f97ca6101d0eade70a1efa432512432c49"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaces/{workspace} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#get-workspace-metadata-by-id"},{"kind":"code","literal":"GET /api/v2/workspaces/{workspace}","chunkId":"reference/api/workspaces#get-workspace-metadata-by-id"},{"kind":"code","literal":"workspace","chunkId":"reference/api/workspaces#get-workspace-metadata-by-id"},{"kind":"code","literal":"include_deleted","chunkId":"reference/api/workspaces#get-workspace-metadata-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#get-workspace-metadata-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#get-workspace-metadata-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/workspaces#get-workspace-metadata-by-id"},{"kind":"value","literal":"codersdk.Workspace","chunkId":"reference/api/workspaces#get-workspace-metadata-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/workspaces#get-workspace-metadata-by-id"}]
sources: [{"chunkId":"reference/api/workspaces#get-workspace-metadata-by-id","url":"/docs/reference/api/workspaces#get-workspace-metadata-by-id","anchor":"get-workspace-metadata-by-id"}]
---

Returns a workspace and its metadata looked up by ID.
