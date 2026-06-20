---
id: "reference/api/users#update-user-profile"
title: "Users"
heading: "Update user profile"
group: "Reference"
order: 1994
url: "/docs/reference/api/users#update-user-profile"
anchor: "update-user-profile"
terms: ["update","user","profile","updates","fields","such","username","name","example","request","curl","http","coder","server","8080","users","content","type","application","json","accept","session","token","string","body","section","codersdk","updateuserprofilerequest","tools","ietf","code","samples","apikey","parameter","parameters","required","description","path","true","updated"]
hash: "7e5a766950ee1198c76403ac37dd07c86ddad8443bb792e4b876765e6cc06f6b"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/users/{user}/profile \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#update-user-profile"},{"kind":"code","literal":"{\n  \"name\": \"string\",\n  \"username\": \"string\"\n}","chunkId":"reference/api/users#update-user-profile"},{"kind":"code","literal":"PUT /api/v2/users/{user}/profile","chunkId":"reference/api/users#update-user-profile"},{"kind":"code","literal":"user","chunkId":"reference/api/users#update-user-profile"},{"kind":"code","literal":"body","chunkId":"reference/api/users#update-user-profile"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#update-user-profile"},{"kind":"value","literal":"codersdk.UpdateUserProfileRequest","chunkId":"reference/api/users#update-user-profile"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#update-user-profile"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#update-user-profile"},{"kind":"value","literal":"codersdk.User","chunkId":"reference/api/users#update-user-profile"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#update-user-profile"}]
sources: [{"chunkId":"reference/api/users#update-user-profile","url":"/docs/reference/api/users#update-user-profile","anchor":"update-user-profile"}]
---

Updates a user's profile fields, such as username and name.
