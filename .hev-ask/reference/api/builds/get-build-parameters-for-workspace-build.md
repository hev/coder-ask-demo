---
id: "reference/api/builds#get-build-parameters-for-workspace-build"
title: "Builds"
heading: "Get build parameters for workspace build"
group: "Reference"
order: 1177
url: "/docs/reference/api/builds#get-build-parameters-for-workspace-build"
anchor: "get-build-parameters-for-workspace-build"
terms: ["build","parameters","workspace","returns","rich","parameter","name","value","pairs","were","supplied","given","example","request","curl","http","coder","server","8080","workspacebuilds","workspacebuild","accept","application","json","session","token","string","array","item","section","tools","ietf","codersdk","workspacebuildparameter","code","samples","apikey","type","required","description"]
hash: "58826a77963e1564747d25555efec035f5a05e7f4f350be282ff13bc7111da16"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspacebuilds/{workspacebuild}/parameters \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/builds#get-build-parameters-for-workspace-build"},{"kind":"code","literal":"[\n  {\n    \"name\": \"string\",\n    \"value\": \"string\"\n  }\n]","chunkId":"reference/api/builds#get-build-parameters-for-workspace-build"},{"kind":"code","literal":"GET /api/v2/workspacebuilds/{workspacebuild}/parameters","chunkId":"reference/api/builds#get-build-parameters-for-workspace-build"},{"kind":"code","literal":"workspacebuild","chunkId":"reference/api/builds#get-build-parameters-for-workspace-build"},{"kind":"code","literal":"[array item]","chunkId":"reference/api/builds#get-build-parameters-for-workspace-build"},{"kind":"code","literal":"» name","chunkId":"reference/api/builds#get-build-parameters-for-workspace-build"},{"kind":"code","literal":"» value","chunkId":"reference/api/builds#get-build-parameters-for-workspace-build"},{"kind":"value","literal":"section-6","chunkId":"reference/api/builds#get-build-parameters-for-workspace-build"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/builds#get-build-parameters-for-workspace-build"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/builds#get-build-parameters-for-workspace-build"},{"kind":"value","literal":"codersdk.WorkspaceBuildParameter","chunkId":"reference/api/builds#get-build-parameters-for-workspace-build"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/builds#get-build-parameters-for-workspace-build"}]
sources: [{"chunkId":"reference/api/builds#get-build-parameters-for-workspace-build","url":"/docs/reference/api/builds#get-build-parameters-for-workspace-build","anchor":"get-build-parameters-for-workspace-build"}]
---

Returns the rich parameter name/value pairs that were supplied to a given workspace build.
