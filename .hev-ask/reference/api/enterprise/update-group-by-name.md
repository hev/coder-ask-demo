---
id: "reference/api/enterprise#update-group-by-name"
title: "Enterprise"
heading: "Update group by name"
group: "Reference"
order: 1279
url: "/docs/reference/api/enterprise#update-group-by-name"
anchor: "update-group-by-name"
terms: ["update","group","name","updates","identified","allowing","changes","metadata","quota","adding","removing","members","example","request","curl","patch","http","coder","server","8080","groups","content","type","application","json","accept","session","token","users","string","avatar","display","allowance","remove","body","section","codersdk","patchgrouprequest","tools","ietf"]
hash: "a62cb7f5462cf7ded6c6abc7ad4906fc39c7d78d32dd76681ad232b0db3d256c"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/groups/{group} \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#update-group-by-name"},{"kind":"code","literal":"{\n  \"add_users\": [\n    \"string\"\n  ],\n  \"avatar_url\": \"string\",\n  \"display_name\": \"string\",\n  \"name\": \"string\",\n  \"quota_allowance\": 0,\n  \"remove_users\": [\n    \"string\"\n  ]\n}","chunkId":"reference/api/enterprise#update-group-by-name"},{"kind":"code","literal":"PATCH /api/v2/groups/{group}","chunkId":"reference/api/enterprise#update-group-by-name"},{"kind":"code","literal":"group","chunkId":"reference/api/enterprise#update-group-by-name"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#update-group-by-name"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#update-group-by-name"},{"kind":"value","literal":"codersdk.PatchGroupRequest","chunkId":"reference/api/enterprise#update-group-by-name"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#update-group-by-name"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#update-group-by-name"},{"kind":"value","literal":"codersdk.Group","chunkId":"reference/api/enterprise#update-group-by-name"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#update-group-by-name"}]
sources: [{"chunkId":"reference/api/enterprise#update-group-by-name","url":"/docs/reference/api/enterprise#update-group-by-name","anchor":"update-group-by-name"}]
---

Updates a group identified by name, allowing changes to metadata, quota, and adding or removing members.
