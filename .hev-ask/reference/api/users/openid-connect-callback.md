---
id: "reference/api/users#openid-connect-callback"
title: "Users"
heading: "OpenID Connect Callback"
group: "Reference"
order: 1988
url: "/docs/reference/api/users#openid-connect-callback"
anchor: "openid-connect-callback"
terms: ["openid","connect","callback","redirect","endpoint","completes","login","example","request","curl","http","coder","server","8080","users","oidc","session","token","section","tools","ietf","code","samples","apikey","responses","status","meaning","description","schema","temporary","perform","operation","must","authenticated","learn","more"]
hash: "f531636fbf4ce003dec2b37745784921b97965ce5dae240803794fce2ddbcebe"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/oidc/callback \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#openid-connect-callback"},{"kind":"code","literal":"GET /api/v2/users/oidc/callback","chunkId":"reference/api/users#openid-connect-callback"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#openid-connect-callback"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#openid-connect-callback"},{"kind":"value","literal":"section-6.4.7","chunkId":"reference/api/users#openid-connect-callback"},{"kind":"value","literal":"6.4.7","chunkId":"reference/api/users#openid-connect-callback"}]
sources: [{"chunkId":"reference/api/users#openid-connect-callback","url":"/docs/reference/api/users#openid-connect-callback","anchor":"openid-connect-callback"}]
---

The redirect callback endpoint that completes OpenID Connect login.
