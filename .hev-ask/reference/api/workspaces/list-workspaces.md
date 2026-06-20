---
id: "reference/api/workspaces#list-workspaces"
title: "Workspaces"
heading: "List workspaces"
group: "Reference"
order: 2008
url: "/docs/reference/api/workspaces#list-workspaces"
anchor: "list-workspaces"
terms: ["list","workspaces","lists","filtering","pagination","example","request","curl","http","coder","server","8080","accept","application","json","session","token","value","limit","offset","section","tools","ietf","codersdk","workspacesresponse","code","samples","apikey","parameters","name","type","required","description","query","string","false","search","format","available","keys"]
hash: "cb341c83f1f229c34ada70e2504a078c266d404c0cc6c05a25376c0b8b044e02"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaces \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#list-workspaces"},{"kind":"code","literal":"GET /api/v2/workspaces","chunkId":"reference/api/workspaces#list-workspaces"},{"kind":"code","literal":"key:value","chunkId":"reference/api/workspaces#list-workspaces"},{"kind":"code","literal":"limit","chunkId":"reference/api/workspaces#list-workspaces"},{"kind":"code","literal":"offset","chunkId":"reference/api/workspaces#list-workspaces"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#list-workspaces"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#list-workspaces"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/workspaces#list-workspaces"},{"kind":"value","literal":"codersdk.WorkspacesResponse","chunkId":"reference/api/workspaces#list-workspaces"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/workspaces#list-workspaces"}]
sources: [{"chunkId":"reference/api/workspaces#list-workspaces","url":"/docs/reference/api/workspaces#list-workspaces","anchor":"list-workspaces"}]
---

Lists workspaces with filtering and pagination.
