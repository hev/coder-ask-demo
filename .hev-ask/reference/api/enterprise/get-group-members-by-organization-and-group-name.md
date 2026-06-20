---
id: "reference/api/enterprise#get-group-members-by-organization-and-group-name"
title: "Enterprise"
heading: "Get group members by organization and group name"
group: "Reference"
order: 1238
url: "/docs/reference/api/enterprise#get-group-members-by-organization-and-group-name"
anchor: "get-group-members-by-organization-and-group-name"
terms: ["group","members","organization","name","returns","paginated","searchable","list","identified","example","request","curl","http","coder","server","8080","organizations","groups","groupname","accept","application","json","session","token","after","limit","offset","section","tools","ietf","codersdk","groupmembersresponse","code","samples","apikey","parameters","type","required","description","path"]
hash: "ba6e84fe9a5cd319b25eb1d67328f5a0c995270aeb8a6f65a25fd51b87e57f4d"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/organizations/{organization}/groups/{groupName}/members \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-group-members-by-organization-and-group-name"},{"kind":"code","literal":"GET /api/v2/organizations/{organization}/groups/{groupName}/members","chunkId":"reference/api/enterprise#get-group-members-by-organization-and-group-name"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#get-group-members-by-organization-and-group-name"},{"kind":"code","literal":"groupName","chunkId":"reference/api/enterprise#get-group-members-by-organization-and-group-name"},{"kind":"code","literal":"after_id","chunkId":"reference/api/enterprise#get-group-members-by-organization-and-group-name"},{"kind":"code","literal":"limit","chunkId":"reference/api/enterprise#get-group-members-by-organization-and-group-name"},{"kind":"code","literal":"offset","chunkId":"reference/api/enterprise#get-group-members-by-organization-and-group-name"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-group-members-by-organization-and-group-name"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-group-members-by-organization-and-group-name"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-group-members-by-organization-and-group-name"},{"kind":"value","literal":"codersdk.GroupMembersResponse","chunkId":"reference/api/enterprise#get-group-members-by-organization-and-group-name"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-group-members-by-organization-and-group-name"}]
sources: [{"chunkId":"reference/api/enterprise#get-group-members-by-organization-and-group-name","url":"/docs/reference/api/enterprise#get-group-members-by-organization-and-group-name","anchor":"get-group-members-by-organization-and-group-name"}]
---

Returns a paginated, searchable list of group members identified by organization and group name.
