---
id: "reference/api/enterprise#oauth2-authorization-request-post---process-authorization"
title: "Enterprise"
heading: "OAuth2 authorization request (POST - process authorization)"
group: "Reference"
order: 1265
url: "/docs/reference/api/enterprise#oauth2-authorization-request-post---process-authorization"
anchor: "oauth2-authorization-request-post---process-authorization"
terms: ["oauth2","authorization","request","post","process","processes","user","decision","redirects","back","client","code","example","curl","http","coder","server","8080","authorize","string","state","response","type","session","token","redirect","scope","section","tools","ietf","samples","clientid","responsetype","apikey","parameters","name","required","description","query","true"]
hash: "0ea368dabc1cf8e5cbda1a3b82745d0d5a138c97da92bf3aed352f707af98ba4"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/oauth2/authorize?client_id=string\u0026state=string\u0026response_type=code \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#oauth2-authorization-request-post---process-authorization"},{"kind":"code","literal":"POST /oauth2/authorize","chunkId":"reference/api/enterprise#oauth2-authorization-request-post---process-authorization"},{"kind":"code","literal":"client_id","chunkId":"reference/api/enterprise#oauth2-authorization-request-post---process-authorization"},{"kind":"code","literal":"state","chunkId":"reference/api/enterprise#oauth2-authorization-request-post---process-authorization"},{"kind":"code","literal":"response_type","chunkId":"reference/api/enterprise#oauth2-authorization-request-post---process-authorization"},{"kind":"code","literal":"redirect_uri","chunkId":"reference/api/enterprise#oauth2-authorization-request-post---process-authorization"},{"kind":"code","literal":"scope","chunkId":"reference/api/enterprise#oauth2-authorization-request-post---process-authorization"},{"kind":"code","literal":"code","chunkId":"reference/api/enterprise#oauth2-authorization-request-post---process-authorization"},{"kind":"code","literal":"token","chunkId":"reference/api/enterprise#oauth2-authorization-request-post---process-authorization"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#oauth2-authorization-request-post---process-authorization"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#oauth2-authorization-request-post---process-authorization"},{"kind":"value","literal":"section-6.4.3","chunkId":"reference/api/enterprise#oauth2-authorization-request-post---process-authorization"},{"kind":"value","literal":"6.4.3","chunkId":"reference/api/enterprise#oauth2-authorization-request-post---process-authorization"}]
sources: [{"chunkId":"reference/api/enterprise#oauth2-authorization-request-post---process-authorization","url":"/docs/reference/api/enterprise#oauth2-authorization-request-post---process-authorization","anchor":"oauth2-authorization-request-post---process-authorization"}]
---

Processes a user's OAuth2 authorization decision and redirects back to the client with an authorization code.
