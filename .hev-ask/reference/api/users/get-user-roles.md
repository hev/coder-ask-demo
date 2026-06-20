---
id: "reference/api/users#get-user-roles"
title: "Users"
heading: "Get user roles"
group: "Reference"
order: 1983
url: "/docs/reference/api/users#get-user-roles"
anchor: "get-user-roles"
terms: ["user","roles","returns","currently","assigned","example","request","curl","http","coder","server","8080","users","accept","application","json","session","token","section","tools","ietf","codersdk","code","samples","apikey","parameters","name","type","required","description","path","string","true","responses","response","avatarurl","createdat","2019","24t14","email"]
hash: "2eec5bd03c2f992ea710cc7a8dc04e05351aceba685fc53990cc9bf78af96ae6"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/{user}/roles \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#get-user-roles"},{"kind":"code","literal":"GET /api/v2/users/{user}/roles","chunkId":"reference/api/users#get-user-roles"},{"kind":"code","literal":"user","chunkId":"reference/api/users#get-user-roles"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#get-user-roles"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#get-user-roles"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#get-user-roles"},{"kind":"value","literal":"codersdk.User","chunkId":"reference/api/users#get-user-roles"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#get-user-roles"}]
sources: [{"chunkId":"reference/api/users#get-user-roles","url":"/docs/reference/api/users#get-user-roles","anchor":"get-user-roles"}]
---

Returns the roles currently assigned to a user.
