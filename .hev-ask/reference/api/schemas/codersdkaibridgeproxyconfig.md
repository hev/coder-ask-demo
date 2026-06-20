---
id: "reference/api/schemas#codersdkaibridgeproxyconfig"
title: "Schemas"
heading: "codersdk.AIBridgeProxyConfig"
group: "Reference"
order: 1400
url: "/docs/reference/api/schemas#codersdkaibridgeproxyconfig"
anchor: "codersdkaibridgeproxyconfig"
terms: ["codersdk","aibridgeproxyconfig","configuration","block","bridge","proxy","settings","coder","public","allowed","private","cidrs","string","dump","cert","file","domain","allowlist","enabled","true","listen","addr","upstream","allowedprivatecidrs","apidumpdir","certfile","domainallowlist","keyfile","listenaddr","tlscertfile","tlskeyfile","upstreamproxy","upstreamproxyca","properties","name","type","required","restrictions","description","array"]
hash: "f6ae1efd6587d9239c382c570aab81a41a518c6ef6d6127c5c0a0609442bbe8e"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"allowed_private_cidrs\": [\n    \"string\"\n  ],\n  \"api_dump_dir\": \"string\",\n  \"cert_file\": \"string\",\n  \"domain_allowlist\": [\n    \"string\"\n  ],\n  \"enabled\": true,\n  \"key_file\": \"string\",\n  \"listen_addr\": \"string\",\n  \"tls_cert_file\": \"string\",\n  \"tls_key_file\": \"string\",\n  \"upstream_proxy\": \"string\",\n  \"upstream_proxy_ca\": \"string\"\n}","chunkId":"reference/api/schemas#codersdkaibridgeproxyconfig"},{"kind":"code","literal":"allowed_private_cidrs","chunkId":"reference/api/schemas#codersdkaibridgeproxyconfig"},{"kind":"code","literal":"api_dump_dir","chunkId":"reference/api/schemas#codersdkaibridgeproxyconfig"},{"kind":"code","literal":"cert_file","chunkId":"reference/api/schemas#codersdkaibridgeproxyconfig"},{"kind":"code","literal":"domain_allowlist","chunkId":"reference/api/schemas#codersdkaibridgeproxyconfig"},{"kind":"code","literal":"enabled","chunkId":"reference/api/schemas#codersdkaibridgeproxyconfig"},{"kind":"code","literal":"key_file","chunkId":"reference/api/schemas#codersdkaibridgeproxyconfig"},{"kind":"code","literal":"listen_addr","chunkId":"reference/api/schemas#codersdkaibridgeproxyconfig"},{"kind":"code","literal":"tls_cert_file","chunkId":"reference/api/schemas#codersdkaibridgeproxyconfig"},{"kind":"code","literal":"tls_key_file","chunkId":"reference/api/schemas#codersdkaibridgeproxyconfig"},{"kind":"code","literal":"upstream_proxy","chunkId":"reference/api/schemas#codersdkaibridgeproxyconfig"},{"kind":"code","literal":"upstream_proxy_ca","chunkId":"reference/api/schemas#codersdkaibridgeproxyconfig"},{"kind":"value","literal":"codersdk.AIBridgeProxyConfig","chunkId":"reference/api/schemas#codersdkaibridgeproxyconfig"}]
sources: [{"chunkId":"reference/api/schemas#codersdkaibridgeproxyconfig","url":"/docs/reference/api/schemas#codersdkaibridgeproxyconfig","anchor":"codersdkaibridgeproxyconfig"}]
---

Configuration block for AI bridge proxy settings in the Coder SDK / public API.
