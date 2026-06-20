---
id: "reference/api/users#check-initial-user-created"
title: "Users"
heading: "Check initial user created"
group: "Reference"
order: 1962
url: "/docs/reference/api/users#check-initial-user-created"
anchor: "check-initial-user-created"
terms: ["check","initial","user","created","reports","whether","first","been","deployment","example","request","curl","http","coder","server","8080","users","accept","application","json","session","token","detail","string","message","validations","field","section","tools","ietf","codersdk","response","code","samples","apikey","responses","status","meaning","description","schema"]
hash: "171dfae98f455eabc5ad9961a29427c62d4a115d9c957f76a64825054d00e51f"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/first \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#check-initial-user-created"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/users#check-initial-user-created"},{"kind":"code","literal":"GET /api/v2/users/first","chunkId":"reference/api/users#check-initial-user-created"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#check-initial-user-created"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#check-initial-user-created"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#check-initial-user-created"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/users#check-initial-user-created"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#check-initial-user-created"}]
sources: [{"chunkId":"reference/api/users#check-initial-user-created","url":"/docs/reference/api/users#check-initial-user-created","anchor":"check-initial-user-created"}]
---

Reports whether the first (initial) user has been created on the deployment.
