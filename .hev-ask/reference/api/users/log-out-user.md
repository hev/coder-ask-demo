---
id: "reference/api/users#log-out-user"
title: "Users"
heading: "Log out user"
group: "Reference"
order: 1986
url: "/docs/reference/api/users#log-out-user"
anchor: "log-out-user"
terms: ["user","logs","invalidating","their","current","session","example","request","curl","post","http","coder","server","8080","users","logout","accept","application","json","token","detail","string","message","validations","field","section","tools","ietf","codersdk","response","code","samples","apikey","responses","status","meaning","description","schema","perform","operation"]
hash: "626ac90f0144bbe0c4349944ed3f479a238c56628513d773851b1ea992bd6333"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/users/logout \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#log-out-user"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/users#log-out-user"},{"kind":"code","literal":"POST /api/v2/users/logout","chunkId":"reference/api/users#log-out-user"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#log-out-user"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#log-out-user"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#log-out-user"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/users#log-out-user"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#log-out-user"}]
sources: [{"chunkId":"reference/api/users#log-out-user","url":"/docs/reference/api/users#log-out-user","anchor":"log-out-user"}]
---

Logs the user out by invalidating their current session.
