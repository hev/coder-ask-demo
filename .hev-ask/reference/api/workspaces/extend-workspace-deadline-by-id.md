---
id: "reference/api/workspaces#extend-workspace-deadline-by-id"
title: "Workspaces"
heading: "Extend workspace deadline by ID"
group: "Reference"
order: 2001
url: "/docs/reference/api/workspaces#extend-workspace-deadline-by-id"
anchor: "extend-workspace-deadline-by-id"
terms: ["extend","workspace","deadline","extends","running","auto","stop","example","request","curl","http","coder","server","8080","workspaces","content","type","application","json","accept","session","token","2019","24t14","detail","string","message","validations","field","body","section","codersdk","putextendworkspacerequest","tools","ietf","response","code","samples","apikey","parameter"]
hash: "b98625d82e22b7ce0d6c83d05eadd850ed5f1b234137d2e7e250e9ca14b105d4"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/workspaces/{workspace}/extend \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#extend-workspace-deadline-by-id"},{"kind":"code","literal":"{\n  \"deadline\": \"2019-08-24T14:15:22Z\"\n}","chunkId":"reference/api/workspaces#extend-workspace-deadline-by-id"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/workspaces#extend-workspace-deadline-by-id"},{"kind":"code","literal":"PUT /api/v2/workspaces/{workspace}/extend","chunkId":"reference/api/workspaces#extend-workspace-deadline-by-id"},{"kind":"code","literal":"workspace","chunkId":"reference/api/workspaces#extend-workspace-deadline-by-id"},{"kind":"code","literal":"body","chunkId":"reference/api/workspaces#extend-workspace-deadline-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#extend-workspace-deadline-by-id"},{"kind":"value","literal":"codersdk.PutExtendWorkspaceRequest","chunkId":"reference/api/workspaces#extend-workspace-deadline-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#extend-workspace-deadline-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/workspaces#extend-workspace-deadline-by-id"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/workspaces#extend-workspace-deadline-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/workspaces#extend-workspace-deadline-by-id"}]
sources: [{"chunkId":"reference/api/workspaces#extend-workspace-deadline-by-id","url":"/docs/reference/api/workspaces#extend-workspace-deadline-by-id","anchor":"extend-workspace-deadline-by-id"}]
---

Extends a running workspace's auto-stop deadline by its ID.
