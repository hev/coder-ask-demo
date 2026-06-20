---
id: "reference/api/templates#cancel-template-version-by-id"
title: "Templates"
heading: "Cancel template version by ID"
group: "Reference"
order: 1923
url: "/docs/reference/api/templates#cancel-template-version-by-id"
anchor: "cancel-template-version-by-id"
terms: ["cancel","template","version","cancels","progress","provisioner","example","request","curl","patch","http","coder","server","8080","templateversions","templateversion","accept","application","json","session","token","detail","string","message","validations","field","section","tools","ietf","codersdk","response","code","samples","apikey","parameters","name","type","required","description","path"]
hash: "497731b078b6118224a6791c68a9943c0d390d99d1ab7a1341c5c63d6a1d8203"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/templateversions/{templateversion}/cancel \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#cancel-template-version-by-id"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/templates#cancel-template-version-by-id"},{"kind":"code","literal":"PATCH /api/v2/templateversions/{templateversion}/cancel","chunkId":"reference/api/templates#cancel-template-version-by-id"},{"kind":"code","literal":"templateversion","chunkId":"reference/api/templates#cancel-template-version-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#cancel-template-version-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#cancel-template-version-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#cancel-template-version-by-id"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/templates#cancel-template-version-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#cancel-template-version-by-id"}]
sources: [{"chunkId":"reference/api/templates#cancel-template-version-by-id","url":"/docs/reference/api/templates#cancel-template-version-by-id","anchor":"cancel-template-version-by-id"}]
---

Cancels an in-progress provisioner job for a template version.
