---
id: "reference/api/templates#unarchive-template-version"
title: "Templates"
heading: "Unarchive template version"
group: "Reference"
order: 1956
url: "/docs/reference/api/templates#unarchive-template-version"
anchor: "unarchive-template-version"
terms: ["unarchive","template","version","restores","previously","archived","again","example","request","curl","post","http","coder","server","8080","templateversions","templateversion","accept","application","json","session","token","detail","string","message","validations","field","section","tools","ietf","codersdk","response","code","samples","apikey","parameters","name","type","required","description"]
hash: "caf14eb4c9a8e2d8da067a224102cd19c3b173a2ad6c6d84bfcdb7dd875b7e23"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/templateversions/{templateversion}/unarchive \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#unarchive-template-version"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/templates#unarchive-template-version"},{"kind":"code","literal":"POST /api/v2/templateversions/{templateversion}/unarchive","chunkId":"reference/api/templates#unarchive-template-version"},{"kind":"code","literal":"templateversion","chunkId":"reference/api/templates#unarchive-template-version"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#unarchive-template-version"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#unarchive-template-version"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#unarchive-template-version"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/templates#unarchive-template-version"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#unarchive-template-version"}]
sources: [{"chunkId":"reference/api/templates#unarchive-template-version","url":"/docs/reference/api/templates#unarchive-template-version","anchor":"unarchive-template-version"}]
---

Restores a previously archived template version so it can be used again.
