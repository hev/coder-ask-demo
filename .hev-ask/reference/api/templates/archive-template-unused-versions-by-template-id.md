---
id: "reference/api/templates#archive-template-unused-versions-by-template-id"
title: "Templates"
heading: "Archive template unused versions by template id"
group: "Reference"
order: 1921
url: "/docs/reference/api/templates#archive-template-unused-versions-by-template-id"
anchor: "archive-template-unused-versions-by-template-id"
terms: ["archive","template","unused","versions","archives","option","eligible","example","request","curl","post","http","coder","server","8080","templates","content","type","application","json","accept","session","token","true","detail","string","message","validations","field","body","section","codersdk","archivetemplateversionsrequest","tools","ietf","response","code","samples","apikey","parameter"]
hash: "15292096f42511009f42898f01d01719e063ad0f30b2885585b68357eb82e386"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/templates/{template}/versions/archive \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#archive-template-unused-versions-by-template-id"},{"kind":"code","literal":"{\n  \"all\": true\n}","chunkId":"reference/api/templates#archive-template-unused-versions-by-template-id"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/templates#archive-template-unused-versions-by-template-id"},{"kind":"code","literal":"POST /api/v2/templates/{template}/versions/archive","chunkId":"reference/api/templates#archive-template-unused-versions-by-template-id"},{"kind":"code","literal":"template","chunkId":"reference/api/templates#archive-template-unused-versions-by-template-id"},{"kind":"code","literal":"body","chunkId":"reference/api/templates#archive-template-unused-versions-by-template-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#archive-template-unused-versions-by-template-id"},{"kind":"value","literal":"codersdk.ArchiveTemplateVersionsRequest","chunkId":"reference/api/templates#archive-template-unused-versions-by-template-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#archive-template-unused-versions-by-template-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#archive-template-unused-versions-by-template-id"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/templates#archive-template-unused-versions-by-template-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#archive-template-unused-versions-by-template-id"}]
sources: [{"chunkId":"reference/api/templates#archive-template-unused-versions-by-template-id","url":"/docs/reference/api/templates#archive-template-unused-versions-by-template-id","anchor":"archive-template-unused-versions-by-template-id"}]
---

Archives the unused versions of a template, with an option to archive all eligible versions.
