---
id: "reference/api/workspaces#resolve-workspace-autostart-by-id"
title: "Workspaces"
heading: "Resolve workspace autostart by id"
group: "Reference"
order: 2010
url: "/docs/reference/api/workspaces#resolve-workspace-autostart-by-id"
anchor: "resolve-workspace-autostart-by-id"
terms: ["resolve","workspace","autostart","returns","whether","currently","eligible","example","request","curl","http","coder","server","8080","workspaces","accept","application","json","session","token","parameter","mismatch","true","section","tools","ietf","codersdk","resolveautostartresponse","code","samples","apikey","parameters","name","type","required","description","path","string","uuid","responses"]
hash: "4d4e6e62c3759c5dbd708e4ef55e92abe61f8d58610221d9f5383b7d569095cc"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaces/{workspace}/resolve-autostart \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#resolve-workspace-autostart-by-id"},{"kind":"code","literal":"{\n  \"parameter_mismatch\": true\n}","chunkId":"reference/api/workspaces#resolve-workspace-autostart-by-id"},{"kind":"code","literal":"GET /api/v2/workspaces/{workspace}/resolve-autostart","chunkId":"reference/api/workspaces#resolve-workspace-autostart-by-id"},{"kind":"code","literal":"workspace","chunkId":"reference/api/workspaces#resolve-workspace-autostart-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#resolve-workspace-autostart-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#resolve-workspace-autostart-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/workspaces#resolve-workspace-autostart-by-id"},{"kind":"value","literal":"codersdk.ResolveAutostartResponse","chunkId":"reference/api/workspaces#resolve-workspace-autostart-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/workspaces#resolve-workspace-autostart-by-id"}]
sources: [{"chunkId":"reference/api/workspaces#resolve-workspace-autostart-by-id","url":"/docs/reference/api/workspaces#resolve-workspace-autostart-by-id","anchor":"resolve-workspace-autostart-by-id"}]
---

Returns whether a workspace is currently eligible to autostart by its ID.
