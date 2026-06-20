---
id: "reference/api/users#get-user-by-name"
title: "Users"
heading: "Get user by name"
group: "Reference"
order: 1979
url: "/docs/reference/api/users#get-user-by-name"
anchor: "get-user-by-name"
terms: ["user","name","returns","profile","looked","username","example","request","curl","http","coder","server","8080","users","accept","application","json","session","token","section","tools","ietf","codersdk","code","samples","apikey","parameters","type","required","description","path","string","true","responses","response","avatarurl","createdat","2019","24t14","email"]
hash: "dc5f3fad09030c6d8993ec49481b82dc2557692fe23d9d8f7cd36e1f2731885f"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/{user} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#get-user-by-name"},{"kind":"code","literal":"GET /api/v2/users/{user}","chunkId":"reference/api/users#get-user-by-name"},{"kind":"code","literal":"user","chunkId":"reference/api/users#get-user-by-name"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#get-user-by-name"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#get-user-by-name"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#get-user-by-name"},{"kind":"value","literal":"codersdk.User","chunkId":"reference/api/users#get-user-by-name"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#get-user-by-name"}]
sources: [{"chunkId":"reference/api/users#get-user-by-name","url":"/docs/reference/api/users#get-user-by-name","anchor":"get-user-by-name"}]
---

Returns a user's profile looked up by username, ID, or 'me'.
