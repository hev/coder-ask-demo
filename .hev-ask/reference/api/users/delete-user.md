---
id: "reference/api/users#delete-user"
title: "Users"
heading: "Delete user"
group: "Reference"
order: 1968
url: "/docs/reference/api/users#delete-user"
anchor: "delete-user"
terms: ["delete","user","permanently","deletes","account","example","request","curl","http","coder","server","8080","users","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","string","true","responses","status","meaning","schema","perform","operation","must","authenticated","learn","more"]
hash: "901aafb9e692610e48453ce49b3b8d4be76239a5f70f6216e0df10e992606ed3"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/users/{user} \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#delete-user"},{"kind":"code","literal":"DELETE /api/v2/users/{user}","chunkId":"reference/api/users#delete-user"},{"kind":"code","literal":"user","chunkId":"reference/api/users#delete-user"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#delete-user"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#delete-user"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#delete-user"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#delete-user"}]
sources: [{"chunkId":"reference/api/users#delete-user","url":"/docs/reference/api/users#delete-user","anchor":"delete-user"}]
---

Permanently deletes a user account.
