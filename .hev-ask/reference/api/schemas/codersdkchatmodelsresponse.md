---
id: "reference/api/schemas#codersdkchatmodelsresponse"
title: "Schemas"
heading: "codersdk.ChatModelsResponse"
group: "Reference"
order: 1462
url: "/docs/reference/api/schemas#codersdkchatmodelsresponse"
anchor: "codersdkchatmodelsresponse"
terms: ["codersdk","chatmodelsresponse","response","payload","returned","chat","models","endpoint","coder","public","providers","available","true","display","name","string","model","provider","unavailable","reason","missing","chatmodelprovider","displayname","unavailablereason","missingapikey","properties","type","required","restrictions","description","array","false"]
hash: "24b601fda00a2d64bba103b601d4bb244e311a6f49606eead76c1b0c757fb37c"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"providers\": [\n    {\n      \"available\": true,\n      \"models\": [\n        {\n          \"display_name\": \"string\",\n          \"id\": \"string\",\n          \"model\": \"string\",\n          \"provider\": \"string\"\n        }\n      ],\n      \"provider\": \"string\",\n      \"unavailable_reason\": \"missing_api_key\"\n    }\n  ]\n}","chunkId":"reference/api/schemas#codersdkchatmodelsresponse"},{"kind":"code","literal":"providers","chunkId":"reference/api/schemas#codersdkchatmodelsresponse"},{"kind":"value","literal":"codersdk.ChatModelsResponse","chunkId":"reference/api/schemas#codersdkchatmodelsresponse"},{"kind":"value","literal":"codersdk.ChatModelProvider","chunkId":"reference/api/schemas#codersdkchatmodelsresponse"}]
sources: [{"chunkId":"reference/api/schemas#codersdkchatmodelsresponse","url":"/docs/reference/api/schemas#codersdkchatmodelsresponse","anchor":"codersdkchatmodelsresponse"}]
---

Response payload returned by the chat models endpoint in the Coder SDK / public API.
