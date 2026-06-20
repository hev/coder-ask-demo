---
id: "reference/api/enterprise#create-group-for-organization"
title: "Enterprise"
heading: "Create group for organization"
group: "Reference"
order: 1214
url: "/docs/reference/api/enterprise#create-group-for-organization"
anchor: "create-group-for-organization"
terms: ["create","group","organization","creates","within","specified","returning","including","members","quota","allowance","example","request","curl","post","http","coder","server","8080","organizations","groups","content","type","application","json","accept","session","token","avatar","string","display","name","body","section","codersdk","creategrouprequest","tools","ietf","code","samples"]
hash: "0277f8481fcbc76c8ecde7c6a6da7609ef3bbf42a6b18dc94ca6c34c1997c7a3"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/organizations/{organization}/groups \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#create-group-for-organization"},{"kind":"code","literal":"{\n  \"avatar_url\": \"string\",\n  \"display_name\": \"string\",\n  \"name\": \"string\",\n  \"quota_allowance\": 0\n}","chunkId":"reference/api/enterprise#create-group-for-organization"},{"kind":"code","literal":"POST /api/v2/organizations/{organization}/groups","chunkId":"reference/api/enterprise#create-group-for-organization"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#create-group-for-organization"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#create-group-for-organization"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#create-group-for-organization"},{"kind":"value","literal":"codersdk.CreateGroupRequest","chunkId":"reference/api/enterprise#create-group-for-organization"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#create-group-for-organization"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/enterprise#create-group-for-organization"},{"kind":"value","literal":"codersdk.Group","chunkId":"reference/api/enterprise#create-group-for-organization"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/enterprise#create-group-for-organization"}]
sources: [{"chunkId":"reference/api/enterprise#create-group-for-organization","url":"/docs/reference/api/enterprise#create-group-for-organization","anchor":"create-group-for-organization"}]
---

Creates a new group within a specified organization, returning the group including its members and quota allowance.
