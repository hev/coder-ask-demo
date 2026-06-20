---
id: "reference/api/templates#archive-template-version"
title: "Templates"
heading: "Archive template version"
group: "Reference"
order: 1922
url: "/docs/reference/api/templates#archive-template-version"
anchor: "archive-template-version"
terms: ["archive","template","version","archives","single","longer","offered","workspaces","example","request","curl","post","http","coder","server","8080","templateversions","templateversion","accept","application","json","session","token","detail","string","message","validations","field","section","tools","ietf","codersdk","response","code","samples","apikey","parameters","name","type","required"]
hash: "12ffa0ee4fb0e3f6bed216c969e6264493325df8b2c0065aba7bbb06676db6b4"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/templateversions/{templateversion}/archive \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#archive-template-version"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/templates#archive-template-version"},{"kind":"code","literal":"POST /api/v2/templateversions/{templateversion}/archive","chunkId":"reference/api/templates#archive-template-version"},{"kind":"code","literal":"templateversion","chunkId":"reference/api/templates#archive-template-version"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#archive-template-version"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#archive-template-version"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#archive-template-version"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/templates#archive-template-version"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#archive-template-version"}]
sources: [{"chunkId":"reference/api/templates#archive-template-version","url":"/docs/reference/api/templates#archive-template-version","anchor":"archive-template-version"}]
---

Archives a single template version so it is no longer offered for new workspaces.
