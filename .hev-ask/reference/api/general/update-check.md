---
id: "reference/api/general#update-check"
title: "General"
heading: "Update check"
group: "Reference"
order: 1311
url: "/docs/reference/api/general#update-check"
anchor: "update-check"
terms: ["update","check","reports","whether","deployment","current","version","provides","latest","download","example","request","curl","http","coder","server","8080","updatecheck","accept","application","json","true","string","section","tools","ietf","codersdk","updatecheckresponse","code","samples","responses","response","status","meaning","description","schema"]
hash: "5527a5da67d1cb266d631df474b659cf396417a818e5fea46cc4b60fda1e39da"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/updatecheck \\\n  -H 'Accept: application/json'","chunkId":"reference/api/general#update-check"},{"kind":"code","literal":"{\n  \"current\": true,\n  \"url\": \"string\",\n  \"version\": \"string\"\n}","chunkId":"reference/api/general#update-check"},{"kind":"code","literal":"GET /api/v2/updatecheck","chunkId":"reference/api/general#update-check"},{"kind":"value","literal":"section-6","chunkId":"reference/api/general#update-check"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/general#update-check"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/general#update-check"},{"kind":"value","literal":"codersdk.UpdateCheckResponse","chunkId":"reference/api/general#update-check"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/general#update-check"}]
sources: [{"chunkId":"reference/api/general#update-check","url":"/docs/reference/api/general#update-check","anchor":"update-check"}]
---

Reports whether the deployment is on the current version and provides the latest version and download URL.
