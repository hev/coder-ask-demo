---
id: "reference/api/workspaces#get-workspace-metadata-by-user-and-workspace-name"
title: "Workspaces"
heading: "Get workspace metadata by user and workspace name"
group: "Reference"
order: 2006
url: "/docs/reference/api/workspaces#get-workspace-metadata-by-user-and-workspace-name"
anchor: "get-workspace-metadata-by-user-and-workspace-name"
terms: ["workspace","metadata","user","name","returns","looked","owner","example","request","curl","http","coder","server","8080","users","workspacename","accept","application","json","session","token","include","deleted","section","tools","ietf","codersdk","code","samples","apikey","parameters","type","required","description","path","string","true","includedeleted","query","boolean"]
hash: "144d10feec4e637cab52417c7e5d326aed08e8d483700220fdf92ff2e29374d4"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/{user}/workspace/{workspacename} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#get-workspace-metadata-by-user-and-workspace-name"},{"kind":"code","literal":"GET /api/v2/users/{user}/workspace/{workspacename}","chunkId":"reference/api/workspaces#get-workspace-metadata-by-user-and-workspace-name"},{"kind":"code","literal":"user","chunkId":"reference/api/workspaces#get-workspace-metadata-by-user-and-workspace-name"},{"kind":"code","literal":"workspacename","chunkId":"reference/api/workspaces#get-workspace-metadata-by-user-and-workspace-name"},{"kind":"code","literal":"include_deleted","chunkId":"reference/api/workspaces#get-workspace-metadata-by-user-and-workspace-name"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#get-workspace-metadata-by-user-and-workspace-name"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#get-workspace-metadata-by-user-and-workspace-name"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/workspaces#get-workspace-metadata-by-user-and-workspace-name"},{"kind":"value","literal":"codersdk.Workspace","chunkId":"reference/api/workspaces#get-workspace-metadata-by-user-and-workspace-name"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/workspaces#get-workspace-metadata-by-user-and-workspace-name"}]
sources: [{"chunkId":"reference/api/workspaces#get-workspace-metadata-by-user-and-workspace-name","url":"/docs/reference/api/workspaces#get-workspace-metadata-by-user-and-workspace-name","anchor":"get-workspace-metadata-by-user-and-workspace-name"}]
---

Returns a workspace and its metadata looked up by owner and workspace name.
