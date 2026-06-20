---
id: "reference/api/authentication"
title: "Authentication"
heading: null
group: "Reference"
order: 1165
url: "/docs/reference/api/authentication"
anchor: null
terms: ["explains","long","lived","tokens","generated","behalf","user","account","rest","passing","session","token","header","coder","create","curl","http","server","8080","workspaces","perform","actions"]
hash: "0c57fb7e8024eb64b3b6c4467c54f6d331c7ab0935e6b15891ebc14bc6325514"
mode: "source-primary"
facts: [{"kind":"code","literal":"coder tokens create","chunkId":"reference/api/authentication"},{"kind":"code","literal":"curl 'http://coder-server:8080/api/v2/workspaces' \\\n  -H 'Coder-Session-Token: *****'","chunkId":"reference/api/authentication"},{"kind":"code","literal":"Coder-Session-Token","chunkId":"reference/api/authentication"}]
sources: [{"chunkId":"reference/api/authentication","url":"/docs/reference/api/authentication","anchor":null}]
---

Explains that long-lived tokens can be generated to act on behalf of a user account and used with the REST API by passing the session-token header.
