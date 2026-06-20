---
id: "reference/api/enterprise#oauth2-authorization-server-metadata"
title: "Enterprise"
heading: "OAuth2 authorization server metadata"
group: "Reference"
order: 1266
url: "/docs/reference/api/enterprise#oauth2-authorization-server-metadata"
anchor: "oauth2-authorization-server-metadata"
terms: ["oauth2","authorization","server","metadata","serves","document","advertising","endpoints","supported","grant","response","types","example","request","curl","http","coder","8080","well","known","oauth","accept","application","json","section","tools","ietf","codersdk","oauth2authorizationservermetadata","code","samples","responses","authorizationendpoint","string","codechallengemethodssupported","s256","granttypessupported","authorizationcode","issuer","registrationendpoint"]
hash: "ec5c83fc055c358303102a972e188d9576fc7b1d65b7415ff3fe37ff2d541c8c"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/.well-known/oauth-authorization-server \\\n  -H 'Accept: application/json'","chunkId":"reference/api/enterprise#oauth2-authorization-server-metadata"},{"kind":"code","literal":"GET /.well-known/oauth-authorization-server","chunkId":"reference/api/enterprise#oauth2-authorization-server-metadata"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#oauth2-authorization-server-metadata"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#oauth2-authorization-server-metadata"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#oauth2-authorization-server-metadata"},{"kind":"value","literal":"codersdk.OAuth2AuthorizationServerMetadata","chunkId":"reference/api/enterprise#oauth2-authorization-server-metadata"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#oauth2-authorization-server-metadata"}]
sources: [{"chunkId":"reference/api/enterprise#oauth2-authorization-server-metadata","url":"/docs/reference/api/enterprise#oauth2-authorization-server-metadata","anchor":"oauth2-authorization-server-metadata"}]
---

Serves the OAuth2 authorization server metadata document advertising endpoints and supported grant/response types.
