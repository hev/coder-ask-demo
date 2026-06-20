---
id: "reference/api/enterprise#delete-group-by-name"
title: "Enterprise"
heading: "Delete group by name"
group: "Reference"
order: 1220
url: "/docs/reference/api/enterprise#delete-group-by-name"
anchor: "delete-group-by-name"
terms: ["delete","group","name","deletes","identified","returns","deleted","details","example","request","curl","http","coder","server","8080","groups","accept","application","json","session","token","section","tools","ietf","codersdk","code","samples","apikey","parameters","type","required","description","path","string","true","responses","response","avatarurl","displayname","497f6eca"]
hash: "ade55739f454e3d727d6be8bf5ab21bec6a334ce16e536cbcf2bd8ac470caa9e"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/groups/{group} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#delete-group-by-name"},{"kind":"code","literal":"DELETE /api/v2/groups/{group}","chunkId":"reference/api/enterprise#delete-group-by-name"},{"kind":"code","literal":"group","chunkId":"reference/api/enterprise#delete-group-by-name"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#delete-group-by-name"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#delete-group-by-name"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#delete-group-by-name"},{"kind":"value","literal":"codersdk.Group","chunkId":"reference/api/enterprise#delete-group-by-name"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#delete-group-by-name"}]
sources: [{"chunkId":"reference/api/enterprise#delete-group-by-name","url":"/docs/reference/api/enterprise#delete-group-by-name","anchor":"delete-group-by-name"}]
---

Deletes a group identified by name and returns the deleted group's details.
