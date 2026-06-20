---
id: "reference/api/enterprise#scim-20-get-user-by-id"
title: "Enterprise"
heading: "SCIM 2.0: Get user by ID"
group: "Reference"
order: 1272
url: "/docs/reference/api/enterprise#scim-20-get-user-by-id"
anchor: "scim-20-get-user-by-id"
terms: ["scim","user","retrieves","resource","example","request","curl","http","coder","server","8080","users","authorizaiton","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","string","uuid","true","responses","status","meaning","schema","found","perform","operation","must","authenticated","learn","more"]
hash: "8e7e7126534dda437c3371686ee98eabb3bd1b6aeca1f8295418a8f4c42ada65"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/scim/v2/Users/{id} \\\n  -H 'Authorizaiton: API_KEY'","chunkId":"reference/api/enterprise#scim-20-get-user-by-id"},{"kind":"code","literal":"GET /scim/v2/Users/{id}","chunkId":"reference/api/enterprise#scim-20-get-user-by-id"},{"kind":"code","literal":"id","chunkId":"reference/api/enterprise#scim-20-get-user-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#scim-20-get-user-by-id"},{"kind":"value","literal":"2.0","chunkId":"reference/api/enterprise#scim-20-get-user-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#scim-20-get-user-by-id"},{"kind":"value","literal":"section-6.5.4","chunkId":"reference/api/enterprise#scim-20-get-user-by-id"},{"kind":"value","literal":"6.5.4","chunkId":"reference/api/enterprise#scim-20-get-user-by-id"}]
sources: [{"chunkId":"reference/api/enterprise#scim-20-get-user-by-id","url":"/docs/reference/api/enterprise#scim-20-get-user-by-id","anchor":"scim-20-get-user-by-id"}]
---

Retrieves a SCIM 2.0 user resource by ID.
