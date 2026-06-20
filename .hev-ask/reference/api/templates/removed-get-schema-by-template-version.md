---
id: "reference/api/templates#removed-get-schema-by-template-version"
title: "Templates"
heading: "Removed: Get schema by template version"
group: "Reference"
order: 1955
url: "/docs/reference/api/templates#removed-get-schema-by-template-version"
anchor: "removed-get-schema-by-template-version"
terms: ["removed","schema","template","version","endpoint","previously","returned","parameter","example","request","curl","http","coder","server","8080","templateversions","templateversion","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","string","uuid","true","responses","status","meaning","perform","operation","must"]
hash: "d087aa4107605d53eee2f3a0890678acbed1dafe35023531e8d00ea8360d3622"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/templateversions/{templateversion}/schema \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#removed-get-schema-by-template-version"},{"kind":"code","literal":"GET /api/v2/templateversions/{templateversion}/schema","chunkId":"reference/api/templates#removed-get-schema-by-template-version"},{"kind":"code","literal":"templateversion","chunkId":"reference/api/templates#removed-get-schema-by-template-version"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#removed-get-schema-by-template-version"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#removed-get-schema-by-template-version"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#removed-get-schema-by-template-version"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#removed-get-schema-by-template-version"}]
sources: [{"chunkId":"reference/api/templates#removed-get-schema-by-template-version","url":"/docs/reference/api/templates#removed-get-schema-by-template-version","anchor":"removed-get-schema-by-template-version"}]
---

A removed endpoint that previously returned the parameter schema for a template version.
