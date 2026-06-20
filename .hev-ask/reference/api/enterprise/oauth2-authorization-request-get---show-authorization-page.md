---
id: "reference/api/enterprise#oauth2-authorization-request-get---show-authorization-page"
title: "Enterprise"
heading: "OAuth2 authorization request (GET - show authorization page)"
group: "Reference"
order: 1264
url: "/docs/reference/api/enterprise#oauth2-authorization-request-get---show-authorization-page"
anchor: "oauth2-authorization-request-get---show-authorization-page"
terms: ["oauth2","authorization","request","show","page","renders","consent","client","requesting","access","example","curl","http","coder","server","8080","authorize","string","state","response","type","code","session","token","redirect","scope","section","tools","ietf","samples","clientid","responsetype","apikey","parameters","name","required","description","query","true","random"]
hash: "7c4c627d0079251e328f465ffee6f6aec95772e30ecdd3e5207019fa089f16a0"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/oauth2/authorize?client_id=string\u0026state=string\u0026response_type=code \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#oauth2-authorization-request-get---show-authorization-page"},{"kind":"code","literal":"GET /oauth2/authorize","chunkId":"reference/api/enterprise#oauth2-authorization-request-get---show-authorization-page"},{"kind":"code","literal":"client_id","chunkId":"reference/api/enterprise#oauth2-authorization-request-get---show-authorization-page"},{"kind":"code","literal":"state","chunkId":"reference/api/enterprise#oauth2-authorization-request-get---show-authorization-page"},{"kind":"code","literal":"response_type","chunkId":"reference/api/enterprise#oauth2-authorization-request-get---show-authorization-page"},{"kind":"code","literal":"redirect_uri","chunkId":"reference/api/enterprise#oauth2-authorization-request-get---show-authorization-page"},{"kind":"code","literal":"scope","chunkId":"reference/api/enterprise#oauth2-authorization-request-get---show-authorization-page"},{"kind":"code","literal":"code","chunkId":"reference/api/enterprise#oauth2-authorization-request-get---show-authorization-page"},{"kind":"code","literal":"token","chunkId":"reference/api/enterprise#oauth2-authorization-request-get---show-authorization-page"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#oauth2-authorization-request-get---show-authorization-page"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#oauth2-authorization-request-get---show-authorization-page"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#oauth2-authorization-request-get---show-authorization-page"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#oauth2-authorization-request-get---show-authorization-page"}]
sources: [{"chunkId":"reference/api/enterprise#oauth2-authorization-request-get---show-authorization-page","url":"/docs/reference/api/enterprise#oauth2-authorization-request-get---show-authorization-page","anchor":"oauth2-authorization-request-get---show-authorization-page"}]
---

Renders the OAuth2 authorization consent page for a client requesting access.
