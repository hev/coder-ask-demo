---
id: "reference/api/workspaces#get-workspace-timings-by-id"
title: "Workspaces"
heading: "Get workspace timings by ID"
group: "Reference"
order: 2007
url: "/docs/reference/api/workspaces#get-workspace-timings-by-id"
anchor: "get-workspace-timings-by-id"
terms: ["workspace","timings","returns","build","startup","timing","breakdowns","example","request","curl","http","coder","server","8080","workspaces","accept","application","json","session","token","section","tools","ietf","codersdk","workspacebuildtimings","code","samples","apikey","parameters","name","type","required","description","path","string","uuid","true","responses","response","agentconnectiontimings"]
hash: "bc9dccca6a206b25ac36086d2ecefd9cb2854a2a3ff5a956334546bff44d3cef"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaces/{workspace}/timings \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#get-workspace-timings-by-id"},{"kind":"code","literal":"GET /api/v2/workspaces/{workspace}/timings","chunkId":"reference/api/workspaces#get-workspace-timings-by-id"},{"kind":"code","literal":"workspace","chunkId":"reference/api/workspaces#get-workspace-timings-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#get-workspace-timings-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#get-workspace-timings-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/workspaces#get-workspace-timings-by-id"},{"kind":"value","literal":"codersdk.WorkspaceBuildTimings","chunkId":"reference/api/workspaces#get-workspace-timings-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/workspaces#get-workspace-timings-by-id"}]
sources: [{"chunkId":"reference/api/workspaces#get-workspace-timings-by-id","url":"/docs/reference/api/workspaces#get-workspace-timings-by-id","anchor":"get-workspace-timings-by-id"}]
---

Returns build and startup timing breakdowns for a workspace by its ID.
