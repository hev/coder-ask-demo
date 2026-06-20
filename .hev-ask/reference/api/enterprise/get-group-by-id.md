---
id: "reference/api/enterprise#get-group-by-id"
title: "Enterprise"
heading: "Get group by ID"
group: "Reference"
order: 1234
url: "/docs/reference/api/enterprise#get-group-by-id"
anchor: "get-group-by-id"
terms: ["group","fetches","single","optionally","excluding","members","returning","details","membership","example","request","curl","http","coder","server","8080","groups","accept","application","json","session","token","exclude","section","tools","ietf","codersdk","code","samples","apikey","parameters","name","type","required","description","path","string","true","excludemembers","query"]
hash: "4e249447acdc6d42460c5628230ffb59089394d9515ec62831255240eb907b4f"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/groups/{group} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-group-by-id"},{"kind":"code","literal":"GET /api/v2/groups/{group}","chunkId":"reference/api/enterprise#get-group-by-id"},{"kind":"code","literal":"group","chunkId":"reference/api/enterprise#get-group-by-id"},{"kind":"code","literal":"exclude_members","chunkId":"reference/api/enterprise#get-group-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-group-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-group-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-group-by-id"},{"kind":"value","literal":"codersdk.Group","chunkId":"reference/api/enterprise#get-group-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-group-by-id"}]
sources: [{"chunkId":"reference/api/enterprise#get-group-by-id","url":"/docs/reference/api/enterprise#get-group-by-id","anchor":"get-group-by-id"}]
---

Fetches a single group by ID, optionally excluding members, returning its details and membership.
