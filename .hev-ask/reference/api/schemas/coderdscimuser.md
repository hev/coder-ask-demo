---
id: "reference/api/schemas#coderdscimuser"
title: "Schemas"
heading: "coderd.SCIMUser"
group: "Reference"
order: 1383
url: "/docs/reference/api/schemas#coderdscimuser"
anchor: "coderdscimuser"
terms: ["coderd","scimuser","schema","describing","scim","user","object","server","active","true","emails","display","string","primary","type","value","example","groups","null","meta","resourcetype","name","familyname","givenname","schemas","username","properties","required","restrictions","description","boolean","false","prevent","empty","being","interpreted","array","undefined"]
hash: "e248bc9db2205ad7d7f04163d4f4692b7c30b5af736a2f9b826d8632633291cb"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"active\": true,\n  \"emails\": [\n    {\n      \"display\": \"string\",\n      \"primary\": true,\n      \"type\": \"string\",\n      \"value\": \"user@example.com\"\n    }\n  ],\n  \"groups\": [\n    null\n  ],\n  \"id\": \"string\",\n  \"meta\": {\n    \"resourceType\": \"string\"\n  },\n  \"name\": {\n    \"familyName\": \"string\",\n    \"givenName\": \"string\"\n  },\n  \"schemas\": [\n    \"string\"\n  ],\n  \"userName\": \"string\"\n}","chunkId":"reference/api/schemas#coderdscimuser"},{"kind":"code","literal":"active","chunkId":"reference/api/schemas#coderdscimuser"},{"kind":"code","literal":"emails","chunkId":"reference/api/schemas#coderdscimuser"},{"kind":"code","literal":"» display","chunkId":"reference/api/schemas#coderdscimuser"},{"kind":"code","literal":"» primary","chunkId":"reference/api/schemas#coderdscimuser"},{"kind":"code","literal":"» type","chunkId":"reference/api/schemas#coderdscimuser"},{"kind":"code","literal":"» value","chunkId":"reference/api/schemas#coderdscimuser"},{"kind":"code","literal":"groups","chunkId":"reference/api/schemas#coderdscimuser"},{"kind":"code","literal":"id","chunkId":"reference/api/schemas#coderdscimuser"},{"kind":"code","literal":"meta","chunkId":"reference/api/schemas#coderdscimuser"},{"kind":"code","literal":"» resourceType","chunkId":"reference/api/schemas#coderdscimuser"},{"kind":"code","literal":"name","chunkId":"reference/api/schemas#coderdscimuser"},{"kind":"code","literal":"» familyName","chunkId":"reference/api/schemas#coderdscimuser"},{"kind":"code","literal":"» givenName","chunkId":"reference/api/schemas#coderdscimuser"},{"kind":"code","literal":"schemas","chunkId":"reference/api/schemas#coderdscimuser"},{"kind":"code","literal":"userName","chunkId":"reference/api/schemas#coderdscimuser"},{"kind":"value","literal":"coderd.SCIMUser","chunkId":"reference/api/schemas#coderdscimuser"}]
sources: [{"chunkId":"reference/api/schemas#coderdscimuser","url":"/docs/reference/api/schemas#coderdscimuser","anchor":"coderdscimuser"}]
---

Schema describing the SCIM user object in the coderd server.
