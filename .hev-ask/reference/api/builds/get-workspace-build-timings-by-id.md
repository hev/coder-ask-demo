---
id: "reference/api/builds#get-workspace-build-timings-by-id"
title: "Builds"
heading: "Get workspace build timings by ID"
group: "Reference"
order: 1182
url: "/docs/reference/api/builds#get-workspace-build-timings-by-id"
anchor: "get-workspace-build-timings-by-id"
terms: ["workspace","build","timings","returns","stage","timing","data","broken","agent","connection","script","provisioner","step","example","request","curl","http","coder","server","8080","workspacebuilds","workspacebuild","accept","application","json","session","token","section","tools","ietf","codersdk","workspacebuildtimings","code","samples","apikey","parameters","name","type","required","description"]
hash: "4f90c8130fd0e61ddc278b3164040e36ed20ac16b2dafb81c0292d750a4d00fc"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspacebuilds/{workspacebuild}/timings \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/builds#get-workspace-build-timings-by-id"},{"kind":"code","literal":"GET /api/v2/workspacebuilds/{workspacebuild}/timings","chunkId":"reference/api/builds#get-workspace-build-timings-by-id"},{"kind":"code","literal":"workspacebuild","chunkId":"reference/api/builds#get-workspace-build-timings-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/builds#get-workspace-build-timings-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/builds#get-workspace-build-timings-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/builds#get-workspace-build-timings-by-id"},{"kind":"value","literal":"codersdk.WorkspaceBuildTimings","chunkId":"reference/api/builds#get-workspace-build-timings-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/builds#get-workspace-build-timings-by-id"}]
sources: [{"chunkId":"reference/api/builds#get-workspace-build-timings-by-id","url":"/docs/reference/api/builds#get-workspace-build-timings-by-id","anchor":"get-workspace-build-timings-by-id"}]
---

Returns per-stage timing data for a build, broken into agent connection timings, agent script timings, and provisioner step timings.
