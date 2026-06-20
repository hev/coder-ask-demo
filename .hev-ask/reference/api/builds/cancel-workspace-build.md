---
id: "reference/api/builds#cancel-workspace-build"
title: "Builds"
heading: "Cancel workspace build"
group: "Reference"
order: 1175
url: "/docs/reference/api/builds#cancel-workspace-build"
anchor: "cancel-workspace-build"
terms: ["cancel","workspace","build","cancels","progress","optionally","guarded","expected","status","request","rejected","longer","state","example","curl","patch","http","coder","server","8080","workspacebuilds","workspacebuild","accept","application","json","session","token","detail","string","message","validations","field","expect","pending","running","section","tools","ietf","codersdk","response"]
hash: "3639ad2adfe92d6042bee380d42c33cd204966086f2f0110dc57334556d240e7"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/workspacebuilds/{workspacebuild}/cancel \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/builds#cancel-workspace-build"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/builds#cancel-workspace-build"},{"kind":"code","literal":"PATCH /api/v2/workspacebuilds/{workspacebuild}/cancel","chunkId":"reference/api/builds#cancel-workspace-build"},{"kind":"code","literal":"workspacebuild","chunkId":"reference/api/builds#cancel-workspace-build"},{"kind":"code","literal":"expect_status","chunkId":"reference/api/builds#cancel-workspace-build"},{"kind":"code","literal":"pending","chunkId":"reference/api/builds#cancel-workspace-build"},{"kind":"code","literal":"running","chunkId":"reference/api/builds#cancel-workspace-build"},{"kind":"value","literal":"section-6","chunkId":"reference/api/builds#cancel-workspace-build"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/builds#cancel-workspace-build"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/builds#cancel-workspace-build"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/builds#cancel-workspace-build"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/builds#cancel-workspace-build"}]
sources: [{"chunkId":"reference/api/builds#cancel-workspace-build","url":"/docs/reference/api/builds#cancel-workspace-build","anchor":"cancel-workspace-build"}]
---

Cancels an in-progress workspace build by build ID, optionally guarded by an expected job status so the request is rejected if the build is no longer in that state.
