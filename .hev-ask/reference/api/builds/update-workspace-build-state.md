---
id: "reference/api/builds#update-workspace-build-state"
title: "Builds"
heading: "Update workspace build state"
group: "Reference"
order: 1185
url: "/docs/reference/api/builds#update-workspace-build-state"
anchor: "update-workspace-build-state"
terms: ["update","workspace","build","state","replaces","stored","provisioner","internally","during","provisioning","returns","content","success","example","request","curl","http","coder","server","8080","workspacebuilds","workspacebuild","type","application","json","session","token","body","section","codersdk","updateworkspacebuildstaterequest","tools","ietf","code","samples","apikey","parameter","parameters","name","required"]
hash: "64b8a7c88801b64c9778b3728e5dba92b82da1d34d5536c9e28c5ac29d77b5d8"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/workspacebuilds/{workspacebuild}/state \\\n  -H 'Content-Type: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/builds#update-workspace-build-state"},{"kind":"code","literal":"{\n  \"state\": [\n    0\n  ]\n}","chunkId":"reference/api/builds#update-workspace-build-state"},{"kind":"code","literal":"PUT /api/v2/workspacebuilds/{workspacebuild}/state","chunkId":"reference/api/builds#update-workspace-build-state"},{"kind":"code","literal":"workspacebuild","chunkId":"reference/api/builds#update-workspace-build-state"},{"kind":"code","literal":"body","chunkId":"reference/api/builds#update-workspace-build-state"},{"kind":"value","literal":"section-6","chunkId":"reference/api/builds#update-workspace-build-state"},{"kind":"value","literal":"codersdk.UpdateWorkspaceBuildStateRequest","chunkId":"reference/api/builds#update-workspace-build-state"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/builds#update-workspace-build-state"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/builds#update-workspace-build-state"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/builds#update-workspace-build-state"}]
sources: [{"chunkId":"reference/api/builds#update-workspace-build-state","url":"/docs/reference/api/builds#update-workspace-build-state","anchor":"update-workspace-build-state"}]
---

Replaces the stored provisioner state for a workspace build; used internally during provisioning and returns no content on success.
