---
id: "reference/api/builds#get-workspace-build"
title: "Builds"
heading: "Get workspace build"
group: "Reference"
order: 1179
url: "/docs/reference/api/builds#get-workspace-build"
anchor: "get-workspace-build"
terms: ["workspace","build","fetches","single","including","status","transition","provisioner","resource","agent","details","example","request","curl","http","coder","server","8080","workspacebuilds","workspacebuild","accept","application","json","session","token","section","tools","ietf","codersdk","code","samples","apikey","parameters","name","type","required","description","path","string","true"]
hash: "417e9595167436c55aca337b624c30a8cf4cadbbf61b19850b237b33f85620c4"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspacebuilds/{workspacebuild} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/builds#get-workspace-build"},{"kind":"code","literal":"GET /api/v2/workspacebuilds/{workspacebuild}","chunkId":"reference/api/builds#get-workspace-build"},{"kind":"code","literal":"workspacebuild","chunkId":"reference/api/builds#get-workspace-build"},{"kind":"value","literal":"section-6","chunkId":"reference/api/builds#get-workspace-build"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/builds#get-workspace-build"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/builds#get-workspace-build"},{"kind":"value","literal":"codersdk.WorkspaceBuild","chunkId":"reference/api/builds#get-workspace-build"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/builds#get-workspace-build"}]
sources: [{"chunkId":"reference/api/builds#get-workspace-build","url":"/docs/reference/api/builds#get-workspace-build","anchor":"get-workspace-build"}]
---

Fetches a single workspace build by its build ID, including status, transition, provisioner job, and resource/agent details.
