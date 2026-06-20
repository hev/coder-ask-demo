---
id: "reference/api/users#get-oidc-claims-for-the-authenticated-user"
title: "Users"
heading: "Get OIDC claims for the authenticated user"
group: "Reference"
order: 1975
url: "/docs/reference/api/users#get-oidc-claims-for-the-authenticated-user"
anchor: "get-oidc-claims-for-the-authenticated-user"
terms: ["oidc","claims","authenticated","user","returns","identity","associated","example","request","curl","http","coder","server","8080","users","accept","application","json","session","token","section","tools","ietf","codersdk","oidcclaimsresponse","code","samples","apikey","responses","response","status","meaning","description","schema","perform","operation","must","learn","more"]
hash: "8a9c723148b481df4ec1ea9890b5a585ad8dc562509fd41102aaa93c004d6856"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/oidc-claims \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#get-oidc-claims-for-the-authenticated-user"},{"kind":"code","literal":"{\n  \"claims\": {}\n}","chunkId":"reference/api/users#get-oidc-claims-for-the-authenticated-user"},{"kind":"code","literal":"GET /api/v2/users/oidc-claims","chunkId":"reference/api/users#get-oidc-claims-for-the-authenticated-user"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#get-oidc-claims-for-the-authenticated-user"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#get-oidc-claims-for-the-authenticated-user"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#get-oidc-claims-for-the-authenticated-user"},{"kind":"value","literal":"codersdk.OIDCClaimsResponse","chunkId":"reference/api/users#get-oidc-claims-for-the-authenticated-user"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#get-oidc-claims-for-the-authenticated-user"}]
sources: [{"chunkId":"reference/api/users#get-oidc-claims-for-the-authenticated-user","url":"/docs/reference/api/users#get-oidc-claims-for-the-authenticated-user","anchor":"get-oidc-claims-for-the-authenticated-user"}]
---

Returns the OIDC identity claims associated with the authenticated user.
