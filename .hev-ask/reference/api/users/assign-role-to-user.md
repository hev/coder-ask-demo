---
id: "reference/api/users#assign-role-to-user"
title: "Users"
heading: "Assign role to user"
group: "Reference"
order: 1961
url: "/docs/reference/api/users#assign-role-to-user"
anchor: "assign-role-to-user"
terms: ["assign","role","user","updates","site","wide","roles","assigned","example","request","curl","http","coder","server","8080","users","content","type","application","json","accept","session","token","string","body","section","codersdk","updateroles","tools","ietf","code","samples","apikey","parameter","parameters","name","required","description","path","true"]
hash: "f8816eabe8163a9eb651edc1394a7c5ce078f3aea70b3436ee1dc75f600f3ffa"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/users/{user}/roles \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#assign-role-to-user"},{"kind":"code","literal":"{\n  \"roles\": [\n    \"string\"\n  ]\n}","chunkId":"reference/api/users#assign-role-to-user"},{"kind":"code","literal":"PUT /api/v2/users/{user}/roles","chunkId":"reference/api/users#assign-role-to-user"},{"kind":"code","literal":"user","chunkId":"reference/api/users#assign-role-to-user"},{"kind":"code","literal":"body","chunkId":"reference/api/users#assign-role-to-user"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#assign-role-to-user"},{"kind":"value","literal":"codersdk.UpdateRoles","chunkId":"reference/api/users#assign-role-to-user"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#assign-role-to-user"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#assign-role-to-user"},{"kind":"value","literal":"codersdk.User","chunkId":"reference/api/users#assign-role-to-user"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#assign-role-to-user"}]
sources: [{"chunkId":"reference/api/users#assign-role-to-user","url":"/docs/reference/api/users#assign-role-to-user","anchor":"assign-role-to-user"}]
---

Updates the site-wide roles assigned to a user.
