---
id: "reference/api/workspaces#watch-workspace-by-id"
title: "Workspaces"
heading: "Watch workspace by ID"
group: "Reference"
order: 2018
url: "/docs/reference/api/workspaces#watch-workspace-by-id"
anchor: "watch-workspace-by-id"
terms: ["watch","workspace","streams","live","updates","state","example","request","curl","http","coder","server","8080","workspaces","accept","text","event","stream","session","token","section","tools","ietf","codersdk","response","code","samples","apikey","parameters","name","type","required","description","path","string","uuid","true","responses","status","meaning"]
hash: "40104624aa2daef5975cc5688f6719483c1e0f3c1546b8b5fb9c2824ae5338e0"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaces/{workspace}/watch \\\n  -H 'Accept: text/event-stream' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#watch-workspace-by-id"},{"kind":"code","literal":"GET /api/v2/workspaces/{workspace}/watch","chunkId":"reference/api/workspaces#watch-workspace-by-id"},{"kind":"code","literal":"workspace","chunkId":"reference/api/workspaces#watch-workspace-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#watch-workspace-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#watch-workspace-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/workspaces#watch-workspace-by-id"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/workspaces#watch-workspace-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/workspaces#watch-workspace-by-id"}]
sources: [{"chunkId":"reference/api/workspaces#watch-workspace-by-id","url":"/docs/reference/api/workspaces#watch-workspace-by-id","anchor":"watch-workspace-by-id"}]
---

Streams live updates to a workspace's state by its ID.
