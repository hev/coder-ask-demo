---
id: "reference/api/templates#get-template-version-by-id"
title: "Templates"
heading: "Get template version by ID"
group: "Reference"
order: 1941
url: "/docs/reference/api/templates#get-template-version-by-id"
anchor: "get-template-version-by-id"
terms: ["template","version","returns","single","example","request","curl","http","coder","server","8080","templateversions","templateversion","accept","application","json","session","token","section","tools","ietf","codersdk","code","samples","apikey","parameters","name","type","required","description","path","string","uuid","true","responses","response","archived","createdat","2019","24t14"]
hash: "24f14c4bf931b08f616e02465cc4038db890e3616eea5762d1b64df2728d8b0b"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/templateversions/{templateversion} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#get-template-version-by-id"},{"kind":"code","literal":"GET /api/v2/templateversions/{templateversion}","chunkId":"reference/api/templates#get-template-version-by-id"},{"kind":"code","literal":"templateversion","chunkId":"reference/api/templates#get-template-version-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#get-template-version-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#get-template-version-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#get-template-version-by-id"},{"kind":"value","literal":"codersdk.TemplateVersion","chunkId":"reference/api/templates#get-template-version-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#get-template-version-by-id"}]
sources: [{"chunkId":"reference/api/templates#get-template-version-by-id","url":"/docs/reference/api/templates#get-template-version-by-id","anchor":"get-template-version-by-id"}]
---

Returns a single template version by its ID.
