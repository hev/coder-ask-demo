---
id: "reference/api/enterprise#scim-20-update-user-account"
title: "Enterprise"
heading: "SCIM 2.0: Update user account"
group: "Reference"
order: 1276
url: "/docs/reference/api/enterprise#scim-20-update-user-account"
anchor: "scim-20-update-user-account"
terms: ["scim","update","user","account","partially","updates","commonly","activate","deactivate","returning","resulting","example","request","curl","patch","http","coder","server","8080","users","content","type","application","json","accept","authorizaiton","active","true","emails","display","string","primary","value","groups","null","meta","resourcetype","name","familyname","givenname"]
hash: "382a052a5f395dfd641df16afc6c0d33f96acdafc1b9e0527d78915ef626971b"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/scim/v2/Users/{id} \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/scim+json' \\\n  -H 'Authorizaiton: API_KEY'","chunkId":"reference/api/enterprise#scim-20-update-user-account"},{"kind":"code","literal":"{\n  \"active\": true,\n  \"emails\": [\n    {\n      \"display\": \"string\",\n      \"primary\": true,\n      \"type\": \"string\",\n      \"value\": \"user@example.com\"\n    }\n  ],\n  \"groups\": [\n    null\n  ],\n  \"id\": \"string\",\n  \"meta\": {\n    \"resourceType\": \"string\"\n  },\n  \"name\": {\n    \"familyName\": \"string\",\n    \"givenName\": \"string\"\n  },\n  \"schemas\": [\n    \"string\"\n  ],\n  \"userName\": \"string\"\n}","chunkId":"reference/api/enterprise#scim-20-update-user-account"},{"kind":"code","literal":"PATCH /scim/v2/Users/{id}","chunkId":"reference/api/enterprise#scim-20-update-user-account"},{"kind":"code","literal":"id","chunkId":"reference/api/enterprise#scim-20-update-user-account"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#scim-20-update-user-account"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#scim-20-update-user-account"},{"kind":"value","literal":"2.0","chunkId":"reference/api/enterprise#scim-20-update-user-account"},{"kind":"value","literal":"coderd.SCIMUser","chunkId":"reference/api/enterprise#scim-20-update-user-account"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#scim-20-update-user-account"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#scim-20-update-user-account"},{"kind":"value","literal":"codersdk.User","chunkId":"reference/api/enterprise#scim-20-update-user-account"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#scim-20-update-user-account"}]
sources: [{"chunkId":"reference/api/enterprise#scim-20-update-user-account","url":"/docs/reference/api/enterprise#scim-20-update-user-account","anchor":"scim-20-update-user-account"}]
---

Partially updates a user account via SCIM 2.0, commonly to activate or deactivate it, returning the resulting user.
