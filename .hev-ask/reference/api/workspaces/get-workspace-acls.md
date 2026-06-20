---
id: "reference/api/workspaces#get-workspace-acls"
title: "Workspaces"
heading: "Get workspace ACLs"
group: "Reference"
order: 2004
url: "/docs/reference/api/workspaces#get-workspace-acls"
anchor: "get-workspace-acls"
terms: ["workspace","acls","returns","user","group","access","control","entries","sharing","example","request","curl","http","coder","server","8080","workspaces","accept","application","json","session","token","section","tools","ietf","codersdk","workspaceacl","code","samples","apikey","parameters","name","type","required","description","path","string","uuid","true","responses"]
hash: "451c46cb123e0d65d79352713033ff02a8a3f2274d70f13a56e6225c69ca104f"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaces/{workspace}/acl \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#get-workspace-acls"},{"kind":"code","literal":"GET /api/v2/workspaces/{workspace}/acl","chunkId":"reference/api/workspaces#get-workspace-acls"},{"kind":"code","literal":"workspace","chunkId":"reference/api/workspaces#get-workspace-acls"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#get-workspace-acls"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#get-workspace-acls"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/workspaces#get-workspace-acls"},{"kind":"value","literal":"codersdk.WorkspaceACL","chunkId":"reference/api/workspaces#get-workspace-acls"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/workspaces#get-workspace-acls"}]
sources: [{"chunkId":"reference/api/workspaces#get-workspace-acls","url":"/docs/reference/api/workspaces#get-workspace-acls","anchor":"get-workspace-acls"}]
---

Returns the user and group access-control entries sharing a workspace.
