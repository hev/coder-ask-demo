---
id: "reference/api/secrets#delete-a-user-secret"
title: "Secrets"
heading: "Delete a user secret"
group: "Reference"
order: 1905
url: "/docs/reference/api/secrets#delete-a-user-secret"
anchor: "delete-a-user-secret"
terms: ["delete","user","secret","deletes","named","belonging","example","request","curl","http","coder","server","8080","users","secrets","name","session","token","section","tools","ietf","code","samples","apikey","parameters","type","required","description","path","string","true","username","responses","status","meaning","schema","content","perform","operation","must"]
hash: "b4fa34fa7bb6ff50a3597305137bd18c880e3b8fec025f7c71a71b999dea95a1"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/users/{user}/secrets/{name} \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/secrets#delete-a-user-secret"},{"kind":"code","literal":"DELETE /api/v2/users/{user}/secrets/{name}","chunkId":"reference/api/secrets#delete-a-user-secret"},{"kind":"code","literal":"user","chunkId":"reference/api/secrets#delete-a-user-secret"},{"kind":"code","literal":"name","chunkId":"reference/api/secrets#delete-a-user-secret"},{"kind":"value","literal":"section-6","chunkId":"reference/api/secrets#delete-a-user-secret"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/secrets#delete-a-user-secret"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/secrets#delete-a-user-secret"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/secrets#delete-a-user-secret"}]
sources: [{"chunkId":"reference/api/secrets#delete-a-user-secret","url":"/docs/reference/api/secrets#delete-a-user-secret","anchor":"delete-a-user-secret"}]
---

Deletes a named secret belonging to a user.
