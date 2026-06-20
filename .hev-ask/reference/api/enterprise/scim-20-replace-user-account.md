---
id: "reference/api/enterprise#scim-20-replace-user-account"
title: "Enterprise"
heading: "SCIM 2.0: Replace user account"
group: "Reference"
order: 1274
url: "/docs/reference/api/enterprise#scim-20-replace-user-account"
anchor: "scim-20-replace-user-account"
terms: ["scim","replace","user","account","replaces","full","returning","resulting","coder","example","request","curl","http","server","8080","users","content","type","application","json","accept","authorizaiton","active","true","emails","display","string","primary","value","groups","null","meta","resourcetype","name","familyname","givenname","schemas","username","body","section"]
hash: "585ff10ca4bfa84450a9d061c76e6f58206f7c48e818f39fed5d794950d3b564"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/scim/v2/Users/{id} \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/scim+json' \\\n  -H 'Authorizaiton: API_KEY'","chunkId":"reference/api/enterprise#scim-20-replace-user-account"},{"kind":"code","literal":"{\n  \"active\": true,\n  \"emails\": [\n    {\n      \"display\": \"string\",\n      \"primary\": true,\n      \"type\": \"string\",\n      \"value\": \"user@example.com\"\n    }\n  ],\n  \"groups\": [\n    null\n  ],\n  \"id\": \"string\",\n  \"meta\": {\n    \"resourceType\": \"string\"\n  },\n  \"name\": {\n    \"familyName\": \"string\",\n    \"givenName\": \"string\"\n  },\n  \"schemas\": [\n    \"string\"\n  ],\n  \"userName\": \"string\"\n}","chunkId":"reference/api/enterprise#scim-20-replace-user-account"},{"kind":"code","literal":"PUT /scim/v2/Users/{id}","chunkId":"reference/api/enterprise#scim-20-replace-user-account"},{"kind":"code","literal":"id","chunkId":"reference/api/enterprise#scim-20-replace-user-account"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#scim-20-replace-user-account"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#scim-20-replace-user-account"},{"kind":"value","literal":"2.0","chunkId":"reference/api/enterprise#scim-20-replace-user-account"},{"kind":"value","literal":"coderd.SCIMUser","chunkId":"reference/api/enterprise#scim-20-replace-user-account"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#scim-20-replace-user-account"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#scim-20-replace-user-account"},{"kind":"value","literal":"codersdk.User","chunkId":"reference/api/enterprise#scim-20-replace-user-account"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#scim-20-replace-user-account"}]
sources: [{"chunkId":"reference/api/enterprise#scim-20-replace-user-account","url":"/docs/reference/api/enterprise#scim-20-replace-user-account","anchor":"scim-20-replace-user-account"}]
---

Replaces a user account in full via SCIM 2.0, returning the resulting Coder user.
