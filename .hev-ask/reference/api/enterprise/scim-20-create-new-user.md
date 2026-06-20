---
id: "reference/api/enterprise#scim-20-create-new-user"
title: "Enterprise"
heading: "SCIM 2.0: Create new user"
group: "Reference"
order: 1271
url: "/docs/reference/api/enterprise#scim-20-create-new-user"
anchor: "scim-20-create-new-user"
terms: ["scim","create","user","creates","provisioning","external","identity","provider","example","request","curl","post","http","coder","server","8080","users","content","type","application","json","accept","authorizaiton","active","true","emails","display","string","primary","value","groups","null","meta","resourcetype","name","familyname","givenname","schemas","username","body"]
hash: "bd681d4a893e8cc0495207a6c8978a34939a59100dc04c761e37017170607631"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/scim/v2/Users \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Authorizaiton: API_KEY'","chunkId":"reference/api/enterprise#scim-20-create-new-user"},{"kind":"code","literal":"{\n  \"active\": true,\n  \"emails\": [\n    {\n      \"display\": \"string\",\n      \"primary\": true,\n      \"type\": \"string\",\n      \"value\": \"user@example.com\"\n    }\n  ],\n  \"groups\": [\n    null\n  ],\n  \"id\": \"string\",\n  \"meta\": {\n    \"resourceType\": \"string\"\n  },\n  \"name\": {\n    \"familyName\": \"string\",\n    \"givenName\": \"string\"\n  },\n  \"schemas\": [\n    \"string\"\n  ],\n  \"userName\": \"string\"\n}","chunkId":"reference/api/enterprise#scim-20-create-new-user"},{"kind":"code","literal":"POST /scim/v2/Users","chunkId":"reference/api/enterprise#scim-20-create-new-user"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#scim-20-create-new-user"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#scim-20-create-new-user"},{"kind":"value","literal":"2.0","chunkId":"reference/api/enterprise#scim-20-create-new-user"},{"kind":"value","literal":"coderd.SCIMUser","chunkId":"reference/api/enterprise#scim-20-create-new-user"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#scim-20-create-new-user"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#scim-20-create-new-user"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#scim-20-create-new-user"}]
sources: [{"chunkId":"reference/api/enterprise#scim-20-create-new-user","url":"/docs/reference/api/enterprise#scim-20-create-new-user","anchor":"scim-20-create-new-user"}]
---

Creates a new user via SCIM 2.0 provisioning from an external identity provider.
