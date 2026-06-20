---
id: "reference/api/enterprise#delete-workspace-proxy"
title: "Enterprise"
heading: "Delete workspace proxy"
group: "Reference"
order: 1227
url: "/docs/reference/api/enterprise#delete-workspace-proxy"
anchor: "delete-workspace-proxy"
terms: ["delete","workspace","proxy","deletes","name","returns","standard","response","object","example","request","curl","http","coder","server","8080","workspaceproxies","workspaceproxy","accept","application","json","session","token","detail","string","message","validations","field","section","tools","ietf","codersdk","code","samples","apikey","parameters","type","required","description","path"]
hash: "da75d5ed82981b9c1fb97f0a2965c2e511d7e63d41ead05677c33cc676e7a1f8"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/workspaceproxies/{workspaceproxy} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#delete-workspace-proxy"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/enterprise#delete-workspace-proxy"},{"kind":"code","literal":"DELETE /api/v2/workspaceproxies/{workspaceproxy}","chunkId":"reference/api/enterprise#delete-workspace-proxy"},{"kind":"code","literal":"workspaceproxy","chunkId":"reference/api/enterprise#delete-workspace-proxy"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#delete-workspace-proxy"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#delete-workspace-proxy"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#delete-workspace-proxy"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/enterprise#delete-workspace-proxy"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#delete-workspace-proxy"}]
sources: [{"chunkId":"reference/api/enterprise#delete-workspace-proxy","url":"/docs/reference/api/enterprise#delete-workspace-proxy","anchor":"delete-workspace-proxy"}]
---

Deletes a workspace proxy by ID or name and returns a standard response object.
