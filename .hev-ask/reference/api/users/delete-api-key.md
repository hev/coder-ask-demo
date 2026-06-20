---
id: "reference/api/users#delete-api-key"
title: "Users"
heading: "Delete API key"
group: "Reference"
order: 1967
url: "/docs/reference/api/users#delete-api-key"
anchor: "delete-api-key"
terms: ["delete","deletes","belonging","user","example","request","curl","http","coder","server","8080","users","keys","keyid","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","string","true","responses","status","meaning","schema","content","perform","operation","must","authenticated","learn"]
hash: "d4ebab87547a06cc9b0e5bcb126c7920e987d451b3e8a269fc6115c89a17fa26"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/users/{user}/keys/{keyid} \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#delete-api-key"},{"kind":"code","literal":"DELETE /api/v2/users/{user}/keys/{keyid}","chunkId":"reference/api/users#delete-api-key"},{"kind":"code","literal":"user","chunkId":"reference/api/users#delete-api-key"},{"kind":"code","literal":"keyid","chunkId":"reference/api/users#delete-api-key"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#delete-api-key"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#delete-api-key"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/users#delete-api-key"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/users#delete-api-key"}]
sources: [{"chunkId":"reference/api/users#delete-api-key","url":"/docs/reference/api/users#delete-api-key","anchor":"delete-api-key"}]
---

Deletes an API key belonging to a user.
