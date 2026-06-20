---
id: "reference/api/schemas#codersdkcreatetokenrequest"
title: "Schemas"
heading: "codersdk.CreateTokenRequest"
group: "Reference"
order: 1504
url: "/docs/reference/api/schemas#codersdkcreatetokenrequest"
anchor: "codersdkcreatetokenrequest"
terms: ["codersdk","createtokenrequest","request","body","create","token","operation","coder","public","allow","list","string","type","lifetime","scope","scopes","name","apiallowlisttarget","apikeyscope","allowlist","tokenname","properties","required","restrictions","description","array","false","integer","deprecated","instead"]
hash: "5617ccafc3e196596561f390443ef47b64d17dcd627a5b437ffb9c99aad8e4ca"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"allow_list\": [\n    {\n      \"id\": \"string\",\n      \"type\": \"*\"\n    }\n  ],\n  \"lifetime\": 0,\n  \"scope\": \"all\",\n  \"scopes\": [\n    \"all\"\n  ],\n  \"token_name\": \"string\"\n}","chunkId":"reference/api/schemas#codersdkcreatetokenrequest"},{"kind":"code","literal":"allow_list","chunkId":"reference/api/schemas#codersdkcreatetokenrequest"},{"kind":"code","literal":"lifetime","chunkId":"reference/api/schemas#codersdkcreatetokenrequest"},{"kind":"code","literal":"scope","chunkId":"reference/api/schemas#codersdkcreatetokenrequest"},{"kind":"code","literal":"scopes","chunkId":"reference/api/schemas#codersdkcreatetokenrequest"},{"kind":"code","literal":"token_name","chunkId":"reference/api/schemas#codersdkcreatetokenrequest"},{"kind":"value","literal":"codersdk.CreateTokenRequest","chunkId":"reference/api/schemas#codersdkcreatetokenrequest"},{"kind":"value","literal":"codersdk.APIAllowListTarget","chunkId":"reference/api/schemas#codersdkcreatetokenrequest"},{"kind":"value","literal":"codersdk.APIKeyScope","chunkId":"reference/api/schemas#codersdkcreatetokenrequest"}]
sources: [{"chunkId":"reference/api/schemas#codersdkcreatetokenrequest","url":"/docs/reference/api/schemas#codersdkcreatetokenrequest","anchor":"codersdkcreatetokenrequest"}]
---

Request body for the create token operation in the Coder SDK / public API.
