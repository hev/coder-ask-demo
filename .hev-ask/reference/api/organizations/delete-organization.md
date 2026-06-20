---
id: "reference/api/organizations#delete-organization"
title: "Organizations"
heading: "Delete organization"
group: "Reference"
order: 1354
url: "/docs/reference/api/organizations#delete-organization"
anchor: "delete-organization"
terms: ["delete","organization","deletes","name","returning","standard","response","object","example","request","curl","http","coder","server","8080","organizations","accept","application","json","session","token","detail","string","message","validations","field","section","tools","ietf","codersdk","code","samples","apikey","parameters","type","required","description","path","true","responses"]
hash: "c6155efd6b025ed3c85c8e0c5d6d3ac1d7a8b364f4b7fecc6dd72b3b405ed993"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/organizations/{organization} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/organizations#delete-organization"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/organizations#delete-organization"},{"kind":"code","literal":"DELETE /api/v2/organizations/{organization}","chunkId":"reference/api/organizations#delete-organization"},{"kind":"code","literal":"organization","chunkId":"reference/api/organizations#delete-organization"},{"kind":"value","literal":"section-6","chunkId":"reference/api/organizations#delete-organization"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/organizations#delete-organization"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/organizations#delete-organization"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/organizations#delete-organization"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/organizations#delete-organization"}]
sources: [{"chunkId":"reference/api/organizations#delete-organization","url":"/docs/reference/api/organizations#delete-organization","anchor":"delete-organization"}]
---

Deletes an organization by ID or name, returning a standard response object.
