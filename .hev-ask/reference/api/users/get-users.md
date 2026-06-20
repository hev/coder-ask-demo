---
id: "reference/api/users#get-users"
title: "Users"
heading: "Get users"
group: "Reference"
order: 1985
url: "/docs/reference/api/users#get-users"
anchor: "get-users"
terms: ["users","lists","deployment","filtering","pagination","example","request","curl","http","coder","server","8080","accept","application","json","session","token","after","limit","offset","section","tools","ietf","codersdk","getusersresponse","code","samples","apikey","parameters","name","type","required","description","query","string","false","search","afterid","uuid","integer"]
hash: "e306d00c39d750490dad1699bbb85e8fcee23d776c9ad73093cfa2af39139d87"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#get-users"},{"kind":"code","literal":"GET /api/v2/users","chunkId":"reference/api/users#get-users"},{"kind":"code","literal":"after_id","chunkId":"reference/api/users#get-users"},{"kind":"code","literal":"limit","chunkId":"reference/api/users#get-users"},{"kind":"code","literal":"offset","chunkId":"reference/api/users#get-users"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#get-users"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#get-users"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#get-users"},{"kind":"value","literal":"codersdk.GetUsersResponse","chunkId":"reference/api/users#get-users"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#get-users"}]
sources: [{"chunkId":"reference/api/users#get-users","url":"/docs/reference/api/users#get-users","anchor":"get-users"}]
---

Lists users on the deployment, with filtering and pagination.
