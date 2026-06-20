---
id: "reference/api/workspaces#update-workspace-ttl-by-id"
title: "Workspaces"
heading: "Update workspace TTL by ID"
group: "Reference"
order: 2017
url: "/docs/reference/api/workspaces#update-workspace-ttl-by-id"
anchor: "update-workspace-ttl-by-id"
terms: ["update","workspace","updates","time","live","governs","auto","stops","example","request","curl","http","coder","server","8080","workspaces","content","type","application","json","session","token","body","section","codersdk","updateworkspacettlrequest","tools","ietf","code","samples","apikey","parameter","ttlms","parameters","name","required","description","path","string","uuid"]
hash: "d61dd4da9df5b8588f2eb76bbc63f3bcdc6f887073f1f2eb2506e7a55e5233f2"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/workspaces/{workspace}/ttl \\\n  -H 'Content-Type: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#update-workspace-ttl-by-id"},{"kind":"code","literal":"{\n  \"ttl_ms\": 0\n}","chunkId":"reference/api/workspaces#update-workspace-ttl-by-id"},{"kind":"code","literal":"PUT /api/v2/workspaces/{workspace}/ttl","chunkId":"reference/api/workspaces#update-workspace-ttl-by-id"},{"kind":"code","literal":"workspace","chunkId":"reference/api/workspaces#update-workspace-ttl-by-id"},{"kind":"code","literal":"body","chunkId":"reference/api/workspaces#update-workspace-ttl-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#update-workspace-ttl-by-id"},{"kind":"value","literal":"codersdk.UpdateWorkspaceTTLRequest","chunkId":"reference/api/workspaces#update-workspace-ttl-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#update-workspace-ttl-by-id"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/workspaces#update-workspace-ttl-by-id"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/workspaces#update-workspace-ttl-by-id"}]
sources: [{"chunkId":"reference/api/workspaces#update-workspace-ttl-by-id","url":"/docs/reference/api/workspaces#update-workspace-ttl-by-id","anchor":"update-workspace-ttl-by-id"}]
---

Updates the time-to-live that governs when a workspace auto-stops, by its ID.
