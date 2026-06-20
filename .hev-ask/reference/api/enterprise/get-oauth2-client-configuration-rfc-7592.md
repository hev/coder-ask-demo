---
id: "reference/api/enterprise#get-oauth2-client-configuration-rfc-7592"
title: "Enterprise"
heading: "Get OAuth2 client configuration (RFC 7592)"
group: "Reference"
order: 1245
url: "/docs/reference/api/enterprise#get-oauth2-client-configuration-rfc-7592"
anchor: "get-oauth2-client-configuration-rfc-7592"
terms: ["oauth2","client","configuration","7592","retrieves","registered","dynamically","under","example","request","curl","http","coder","server","8080","clients","accept","application","json","section","tools","ietf","codersdk","oauth2clientconfiguration","code","samples","clientid","parameters","name","type","required","description","path","string","true","responses","response","clientidissuedat","clientname","clientsecretexpiresat"]
hash: "0e4b5356a0f2a2bb28841a367198cd77413190022b41741e5f871331b807d901"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/oauth2/clients/{client_id} \\\n  -H 'Accept: application/json'","chunkId":"reference/api/enterprise#get-oauth2-client-configuration-rfc-7592"},{"kind":"code","literal":"GET /oauth2/clients/{client_id}","chunkId":"reference/api/enterprise#get-oauth2-client-configuration-rfc-7592"},{"kind":"code","literal":"client_id","chunkId":"reference/api/enterprise#get-oauth2-client-configuration-rfc-7592"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-oauth2-client-configuration-rfc-7592"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-oauth2-client-configuration-rfc-7592"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-oauth2-client-configuration-rfc-7592"},{"kind":"value","literal":"codersdk.OAuth2ClientConfiguration","chunkId":"reference/api/enterprise#get-oauth2-client-configuration-rfc-7592"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-oauth2-client-configuration-rfc-7592"}]
sources: [{"chunkId":"reference/api/enterprise#get-oauth2-client-configuration-rfc-7592","url":"/docs/reference/api/enterprise#get-oauth2-client-configuration-rfc-7592","anchor":"get-oauth2-client-configuration-rfc-7592"}]
---

Retrieves the registered configuration of a dynamically registered OAuth2 client under RFC 7592.
