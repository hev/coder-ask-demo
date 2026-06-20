---
id: "reference/api/workspaces#update-workspace-metadata-by-id"
title: "Workspaces"
heading: "Update workspace metadata by ID"
group: "Reference"
order: 2016
url: "/docs/reference/api/workspaces#update-workspace-metadata-by-id"
anchor: "update-workspace-metadata-by-id"
terms: ["update","workspace","metadata","updates","such","name","example","request","curl","patch","http","coder","server","8080","workspaces","content","type","application","json","session","token","string","body","section","codersdk","updateworkspacerequest","tools","ietf","code","samples","apikey","parameter","parameters","required","description","path","uuid","true","responses","status"]
hash: "5bdf67ba9a978a104603564c4fd65905084700820f521ab3999bd6dea63b9197"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/workspaces/{workspace} \\\n  -H 'Content-Type: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#update-workspace-metadata-by-id"},{"kind":"code","literal":"{\n  \"name\": \"string\"\n}","chunkId":"reference/api/workspaces#update-workspace-metadata-by-id"},{"kind":"code","literal":"PATCH /api/v2/workspaces/{workspace}","chunkId":"reference/api/workspaces#update-workspace-metadata-by-id"},{"kind":"code","literal":"workspace","chunkId":"reference/api/workspaces#update-workspace-metadata-by-id"},{"kind":"code","literal":"body","chunkId":"reference/api/workspaces#update-workspace-metadata-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#update-workspace-metadata-by-id"},{"kind":"value","literal":"codersdk.UpdateWorkspaceRequest","chunkId":"reference/api/workspaces#update-workspace-metadata-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#update-workspace-metadata-by-id"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/workspaces#update-workspace-metadata-by-id"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/workspaces#update-workspace-metadata-by-id"}]
sources: [{"chunkId":"reference/api/workspaces#update-workspace-metadata-by-id","url":"/docs/reference/api/workspaces#update-workspace-metadata-by-id","anchor":"update-workspace-metadata-by-id"}]
---

Updates a workspace's metadata, such as its name, by ID.
