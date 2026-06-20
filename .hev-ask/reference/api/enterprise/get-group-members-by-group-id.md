---
id: "reference/api/enterprise#get-group-members-by-group-id"
title: "Enterprise"
heading: "Get group members by group ID"
group: "Reference"
order: 1237
url: "/docs/reference/api/enterprise#get-group-members-by-group-id"
anchor: "get-group-members-by-group-id"
terms: ["group","members","returns","paginated","searchable","list","identified","total","count","example","request","curl","http","coder","server","8080","groups","accept","application","json","session","token","after","limit","offset","section","tools","ietf","codersdk","groupmembersresponse","code","samples","apikey","parameters","name","type","required","description","path","string"]
hash: "3776c3ba1de027587cadcdb46a76a1e5b9d2acf570870c56b91de7c4e1550ce0"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/groups/{group}/members \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-group-members-by-group-id"},{"kind":"code","literal":"GET /api/v2/groups/{group}/members","chunkId":"reference/api/enterprise#get-group-members-by-group-id"},{"kind":"code","literal":"group","chunkId":"reference/api/enterprise#get-group-members-by-group-id"},{"kind":"code","literal":"after_id","chunkId":"reference/api/enterprise#get-group-members-by-group-id"},{"kind":"code","literal":"limit","chunkId":"reference/api/enterprise#get-group-members-by-group-id"},{"kind":"code","literal":"offset","chunkId":"reference/api/enterprise#get-group-members-by-group-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-group-members-by-group-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-group-members-by-group-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-group-members-by-group-id"},{"kind":"value","literal":"codersdk.GroupMembersResponse","chunkId":"reference/api/enterprise#get-group-members-by-group-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-group-members-by-group-id"}]
sources: [{"chunkId":"reference/api/enterprise#get-group-members-by-group-id","url":"/docs/reference/api/enterprise#get-group-members-by-group-id","anchor":"get-group-members-by-group-id"}]
---

Returns a paginated, searchable list of members in a group identified by ID, with a total count.
