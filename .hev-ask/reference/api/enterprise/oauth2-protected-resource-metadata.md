---
id: "reference/api/enterprise#oauth2-protected-resource-metadata"
title: "Enterprise"
heading: "OAuth2 protected resource metadata"
group: "Reference"
order: 1268
url: "/docs/reference/api/enterprise#oauth2-protected-resource-metadata"
anchor: "oauth2-protected-resource-metadata"
terms: ["oauth2","protected","resource","metadata","serves","document","identifying","authorization","servers","example","request","curl","http","coder","server","8080","well","known","oauth","accept","application","json","string","bearer","methods","supported","scopes","section","tools","ietf","codersdk","oauth2protectedresourcemetadata","code","samples","responses","response","authorizationservers","bearermethodssupported","scopessupported","status"]
hash: "174286c084467d0ed79de619b53680dfb9d41ef7d56288b68a0beb7721a87ce5"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/.well-known/oauth-protected-resource \\\n  -H 'Accept: application/json'","chunkId":"reference/api/enterprise#oauth2-protected-resource-metadata"},{"kind":"code","literal":"{\n  \"authorization_servers\": [\n    \"string\"\n  ],\n  \"bearer_methods_supported\": [\n    \"string\"\n  ],\n  \"resource\": \"string\",\n  \"scopes_supported\": [\n    \"string\"\n  ]\n}","chunkId":"reference/api/enterprise#oauth2-protected-resource-metadata"},{"kind":"code","literal":"GET /.well-known/oauth-protected-resource","chunkId":"reference/api/enterprise#oauth2-protected-resource-metadata"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#oauth2-protected-resource-metadata"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#oauth2-protected-resource-metadata"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#oauth2-protected-resource-metadata"},{"kind":"value","literal":"codersdk.OAuth2ProtectedResourceMetadata","chunkId":"reference/api/enterprise#oauth2-protected-resource-metadata"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#oauth2-protected-resource-metadata"}]
sources: [{"chunkId":"reference/api/enterprise#oauth2-protected-resource-metadata","url":"/docs/reference/api/enterprise#oauth2-protected-resource-metadata","anchor":"oauth2-protected-resource-metadata"}]
---

Serves the OAuth2 protected resource metadata document identifying the resource and its authorization servers.
