---
id: "reference/api/workspaces#update-workspace-acl"
title: "Workspaces"
heading: "Update workspace ACL"
group: "Reference"
order: 2012
url: "/docs/reference/api/workspaces#update-workspace-acl"
anchor: "update-workspace-acl"
terms: ["update","workspace","updates","user","group","access","control","entries","share","example","request","curl","patch","http","coder","server","8080","workspaces","content","type","application","json","session","token","roles","property1","admin","property2","body","section","codersdk","updateworkspaceacl","tools","ietf","code","samples","apikey","parameter","grouproles","userroles"]
hash: "20ae7dda7f80f27a23b40b6760b2d6d023099e8e419ac958d7c1e179b93ceb98"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/workspaces/{workspace}/acl \\\n  -H 'Content-Type: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#update-workspace-acl"},{"kind":"code","literal":"{\n  \"group_roles\": {\n    \"property1\": \"admin\",\n    \"property2\": \"admin\"\n  },\n  \"user_roles\": {\n    \"property1\": \"admin\",\n    \"property2\": \"admin\"\n  }\n}","chunkId":"reference/api/workspaces#update-workspace-acl"},{"kind":"code","literal":"PATCH /api/v2/workspaces/{workspace}/acl","chunkId":"reference/api/workspaces#update-workspace-acl"},{"kind":"code","literal":"workspace","chunkId":"reference/api/workspaces#update-workspace-acl"},{"kind":"code","literal":"body","chunkId":"reference/api/workspaces#update-workspace-acl"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#update-workspace-acl"},{"kind":"value","literal":"codersdk.UpdateWorkspaceACL","chunkId":"reference/api/workspaces#update-workspace-acl"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#update-workspace-acl"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/workspaces#update-workspace-acl"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/workspaces#update-workspace-acl"}]
sources: [{"chunkId":"reference/api/workspaces#update-workspace-acl","url":"/docs/reference/api/workspaces#update-workspace-acl","anchor":"update-workspace-acl"}]
---

Updates the user and group access-control entries that share a workspace.
