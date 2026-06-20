---
id: "reference/api/enterprise#update-oauth2-client-configuration-rfc-7592"
title: "Enterprise"
heading: "Update OAuth2 client configuration (RFC 7592)"
group: "Reference"
order: 1286
url: "/docs/reference/api/enterprise#update-oauth2-client-configuration-rfc-7592"
anchor: "update-oauth2-client-configuration-rfc-7592"
terms: ["update","oauth2","client","configuration","7592","updates","dynamically","registered","under","example","request","curl","http","coder","server","8080","clients","content","type","application","json","accept","body","section","codersdk","oauth2clientregistrationrequest","tools","ietf","oauth2clientconfiguration","code","samples","clientid","parameter","clientname","string","clienturi","contacts","granttypes","authorizationcode","jwks"]
hash: "4d0c834e3b487b8b063ec37f406edbeb958b04151add1d312b2c84c87282a4ed"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/oauth2/clients/{client_id} \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json'","chunkId":"reference/api/enterprise#update-oauth2-client-configuration-rfc-7592"},{"kind":"code","literal":"PUT /oauth2/clients/{client_id}","chunkId":"reference/api/enterprise#update-oauth2-client-configuration-rfc-7592"},{"kind":"code","literal":"client_id","chunkId":"reference/api/enterprise#update-oauth2-client-configuration-rfc-7592"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#update-oauth2-client-configuration-rfc-7592"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#update-oauth2-client-configuration-rfc-7592"},{"kind":"value","literal":"codersdk.OAuth2ClientRegistrationRequest","chunkId":"reference/api/enterprise#update-oauth2-client-configuration-rfc-7592"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#update-oauth2-client-configuration-rfc-7592"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#update-oauth2-client-configuration-rfc-7592"},{"kind":"value","literal":"codersdk.OAuth2ClientConfiguration","chunkId":"reference/api/enterprise#update-oauth2-client-configuration-rfc-7592"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#update-oauth2-client-configuration-rfc-7592"}]
sources: [{"chunkId":"reference/api/enterprise#update-oauth2-client-configuration-rfc-7592","url":"/docs/reference/api/enterprise#update-oauth2-client-configuration-rfc-7592","anchor":"update-oauth2-client-configuration-rfc-7592"}]
---

Updates the configuration of a dynamically registered OAuth2 client under RFC 7592.
