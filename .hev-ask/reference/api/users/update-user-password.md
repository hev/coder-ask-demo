---
id: "reference/api/users#update-user-password"
title: "Users"
heading: "Update user password"
group: "Reference"
order: 1992
url: "/docs/reference/api/users#update-user-password"
anchor: "update-user-password"
terms: ["update","user","password","changes","example","request","curl","http","coder","server","8080","users","content","type","application","json","session","token","string","body","section","codersdk","updateuserpasswordrequest","tools","ietf","code","samples","apikey","parameter","oldpassword","parameters","name","required","description","path","true","responses","status","meaning","schema"]
hash: "d068a187caa8c4b7c6a4d373c9ab6d23698821191429df549d8dc95906c83a1b"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/users/{user}/password \\\n  -H 'Content-Type: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#update-user-password"},{"kind":"code","literal":"{\n  \"old_password\": \"string\",\n  \"password\": \"string\"\n}","chunkId":"reference/api/users#update-user-password"},{"kind":"code","literal":"PUT /api/v2/users/{user}/password","chunkId":"reference/api/users#update-user-password"},{"kind":"code","literal":"user","chunkId":"reference/api/users#update-user-password"},{"kind":"code","literal":"body","chunkId":"reference/api/users#update-user-password"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#update-user-password"},{"kind":"value","literal":"codersdk.UpdateUserPasswordRequest","chunkId":"reference/api/users#update-user-password"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#update-user-password"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/users#update-user-password"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/users#update-user-password"}]
sources: [{"chunkId":"reference/api/users#update-user-password","url":"/docs/reference/api/users#update-user-password","anchor":"update-user-password"}]
---

Changes a user's password.
