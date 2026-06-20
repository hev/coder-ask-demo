---
id: "reference/api/templates#delete-template-by-id"
title: "Templates"
heading: "Delete template by ID"
group: "Reference"
order: 1928
url: "/docs/reference/api/templates#delete-template-by-id"
anchor: "delete-template-by-id"
terms: ["delete","template","deletes","example","request","curl","http","coder","server","8080","templates","accept","application","json","session","token","detail","string","message","validations","field","section","tools","ietf","codersdk","response","code","samples","apikey","parameters","name","type","required","description","path","uuid","true","responses","status","meaning"]
hash: "cd174333929fb51dd0f582c4d8926eb80cc1af1c6f9eafddc35e9d21a9ffa81f"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/templates/{template} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#delete-template-by-id"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/templates#delete-template-by-id"},{"kind":"code","literal":"DELETE /api/v2/templates/{template}","chunkId":"reference/api/templates#delete-template-by-id"},{"kind":"code","literal":"template","chunkId":"reference/api/templates#delete-template-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#delete-template-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#delete-template-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#delete-template-by-id"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/templates#delete-template-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#delete-template-by-id"}]
sources: [{"chunkId":"reference/api/templates#delete-template-by-id","url":"/docs/reference/api/templates#delete-template-by-id","anchor":"delete-template-by-id"}]
---

Deletes a template by its ID.
