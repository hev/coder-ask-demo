---
id: "reference/api/templates#patch-template-version-by-id"
title: "Templates"
heading: "Patch template version by ID"
group: "Reference"
order: 1953
url: "/docs/reference/api/templates#patch-template-version-by-id"
anchor: "patch-template-version-by-id"
terms: ["patch","template","version","updates","editable","fields","such","name","example","request","curl","http","coder","server","8080","templateversions","templateversion","content","type","application","json","accept","session","token","message","string","body","section","codersdk","patchtemplateversionrequest","tools","ietf","code","samples","apikey","parameter","parameters","required","description","path"]
hash: "b200a3a833d56cf05dfb17b2de88f0c8d2395252bb947c289394355d1c34a3be"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/templateversions/{templateversion} \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#patch-template-version-by-id"},{"kind":"code","literal":"{\n  \"message\": \"string\",\n  \"name\": \"string\"\n}","chunkId":"reference/api/templates#patch-template-version-by-id"},{"kind":"code","literal":"PATCH /api/v2/templateversions/{templateversion}","chunkId":"reference/api/templates#patch-template-version-by-id"},{"kind":"code","literal":"templateversion","chunkId":"reference/api/templates#patch-template-version-by-id"},{"kind":"code","literal":"body","chunkId":"reference/api/templates#patch-template-version-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#patch-template-version-by-id"},{"kind":"value","literal":"codersdk.PatchTemplateVersionRequest","chunkId":"reference/api/templates#patch-template-version-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#patch-template-version-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#patch-template-version-by-id"},{"kind":"value","literal":"codersdk.TemplateVersion","chunkId":"reference/api/templates#patch-template-version-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#patch-template-version-by-id"}]
sources: [{"chunkId":"reference/api/templates#patch-template-version-by-id","url":"/docs/reference/api/templates#patch-template-version-by-id","anchor":"patch-template-version-by-id"}]
---

Updates editable fields of a template version, such as its name, by ID.
