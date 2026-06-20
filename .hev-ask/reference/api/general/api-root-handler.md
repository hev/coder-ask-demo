---
id: "reference/api/general#api-root-handler"
title: "General"
heading: "API root handler"
group: "Reference"
order: 1302
url: "/docs/reference/api/general#api-root-handler"
anchor: "api-root-handler"
terms: ["root","handler","base","path","returning","standard","response","object","example","request","curl","http","coder","server","8080","accept","application","json","detail","string","message","validations","field","section","tools","ietf","codersdk","code","samples","responses","status","meaning","description","schema"]
hash: "8eff4d39572be837cfd3e5f3b1431b86c1236bb1efe17cf72e9e3d4109cd3a65"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/ \\\n  -H 'Accept: application/json'","chunkId":"reference/api/general#api-root-handler"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/general#api-root-handler"},{"kind":"code","literal":"GET /api/v2/","chunkId":"reference/api/general#api-root-handler"},{"kind":"value","literal":"section-6","chunkId":"reference/api/general#api-root-handler"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/general#api-root-handler"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/general#api-root-handler"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/general#api-root-handler"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/general#api-root-handler"}]
sources: [{"chunkId":"reference/api/general#api-root-handler","url":"/docs/reference/api/general#api-root-handler","anchor":"api-root-handler"}]
---

Root handler for the API base path, returning a standard response object.
