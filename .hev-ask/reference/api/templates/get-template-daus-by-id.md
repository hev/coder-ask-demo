---
id: "reference/api/templates#get-template-daus-by-id"
title: "Templates"
heading: "Get template DAUs by ID"
group: "Reference"
order: 1936
url: "/docs/reference/api/templates#get-template-daus-by-id"
anchor: "get-template-daus-by-id"
terms: ["template","daus","returns","daily","active","user","counts","example","request","curl","http","coder","server","8080","templates","accept","application","json","session","token","entries","amount","date","string","hour","offset","section","tools","ietf","codersdk","dausresponse","code","samples","apikey","parameters","name","type","required","description","path"]
hash: "4cbfb835b8469571d3b2d6533fd273f9f38f098555ab8dbf8545b06884a5f109"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/templates/{template}/daus \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#get-template-daus-by-id"},{"kind":"code","literal":"{\n  \"entries\": [\n    {\n      \"amount\": 0,\n      \"date\": \"string\"\n    }\n  ],\n  \"tz_hour_offset\": 0\n}","chunkId":"reference/api/templates#get-template-daus-by-id"},{"kind":"code","literal":"GET /api/v2/templates/{template}/daus","chunkId":"reference/api/templates#get-template-daus-by-id"},{"kind":"code","literal":"template","chunkId":"reference/api/templates#get-template-daus-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#get-template-daus-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#get-template-daus-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#get-template-daus-by-id"},{"kind":"value","literal":"codersdk.DAUsResponse","chunkId":"reference/api/templates#get-template-daus-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#get-template-daus-by-id"}]
sources: [{"chunkId":"reference/api/templates#get-template-daus-by-id","url":"/docs/reference/api/templates#get-template-daus-by-id","anchor":"get-template-daus-by-id"}]
---

Returns daily active user counts for a template by its ID.
