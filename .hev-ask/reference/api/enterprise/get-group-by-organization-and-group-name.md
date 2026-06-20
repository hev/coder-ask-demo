---
id: "reference/api/enterprise#get-group-by-organization-and-group-name"
title: "Enterprise"
heading: "Get group by organization and group name"
group: "Reference"
order: 1235
url: "/docs/reference/api/enterprise#get-group-by-organization-and-group-name"
anchor: "get-group-by-organization-and-group-name"
terms: ["group","organization","name","fetches","plus","returning","details","members","example","request","curl","http","coder","server","8080","organizations","groups","groupname","accept","application","json","session","token","section","tools","ietf","codersdk","code","samples","apikey","parameters","type","required","description","path","string","uuid","true","responses","response"]
hash: "40c55bac385ab4eb02fecf43528cb69a0e5b37c8116d1688e033b791f7d79ba6"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/organizations/{organization}/groups/{groupName} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-group-by-organization-and-group-name"},{"kind":"code","literal":"GET /api/v2/organizations/{organization}/groups/{groupName}","chunkId":"reference/api/enterprise#get-group-by-organization-and-group-name"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#get-group-by-organization-and-group-name"},{"kind":"code","literal":"groupName","chunkId":"reference/api/enterprise#get-group-by-organization-and-group-name"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-group-by-organization-and-group-name"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-group-by-organization-and-group-name"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-group-by-organization-and-group-name"},{"kind":"value","literal":"codersdk.Group","chunkId":"reference/api/enterprise#get-group-by-organization-and-group-name"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-group-by-organization-and-group-name"}]
sources: [{"chunkId":"reference/api/enterprise#get-group-by-organization-and-group-name","url":"/docs/reference/api/enterprise#get-group-by-organization-and-group-name","anchor":"get-group-by-organization-and-group-name"}]
---

Fetches a group by its organization plus group name, returning its details and members.
