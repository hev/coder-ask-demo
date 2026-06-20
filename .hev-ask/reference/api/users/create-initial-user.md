---
id: "reference/api/users#create-initial-user"
title: "Users"
heading: "Create initial user"
group: "Reference"
order: 1963
url: "/docs/reference/api/users#create-initial-user"
anchor: "create-initial-user"
terms: ["create","initial","user","creates","first","administrator","during","setup","deployment","example","request","curl","post","http","coder","server","8080","users","content","type","application","json","accept","session","token","organization","7c60d51f","b44e","4682","87d6","449835ea4de6","a169451c","8525","4352","b8ca","070dd449a1a5","body","section","codersdk","createfirstuserrequest"]
hash: "795b256faf3543e15d8f3e01742dcda31598f1888bb0698c745cfee1650a76be"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/users/first \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#create-initial-user"},{"kind":"code","literal":"{\n  \"organization_id\": \"7c60d51f-b44e-4682-87d6-449835ea4de6\",\n  \"user_id\": \"a169451c-8525-4352-b8ca-070dd449a1a5\"\n}","chunkId":"reference/api/users#create-initial-user"},{"kind":"code","literal":"POST /api/v2/users/first","chunkId":"reference/api/users#create-initial-user"},{"kind":"code","literal":"body","chunkId":"reference/api/users#create-initial-user"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#create-initial-user"},{"kind":"value","literal":"codersdk.CreateFirstUserRequest","chunkId":"reference/api/users#create-initial-user"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#create-initial-user"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/users#create-initial-user"},{"kind":"value","literal":"codersdk.CreateFirstUserResponse","chunkId":"reference/api/users#create-initial-user"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/users#create-initial-user"}]
sources: [{"chunkId":"reference/api/users#create-initial-user","url":"/docs/reference/api/users#create-initial-user","anchor":"create-initial-user"}]
---

Creates the first administrator user during initial setup of a new deployment.
