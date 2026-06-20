---
id: "reference/api/enterprise#delete-oauth2-client-registration-rfc-7592"
title: "Enterprise"
heading: "Delete OAuth2 client registration (RFC 7592)"
group: "Reference"
order: 1225
url: "/docs/reference/api/enterprise#delete-oauth2-client-registration-rfc-7592"
anchor: "delete-oauth2-client-registration-rfc-7592"
terms: ["delete","oauth2","client","registration","7592","deletes","dynamically","registered","under","management","protocol","example","request","curl","http","coder","server","8080","clients","section","tools","ietf","code","samples","clientid","parameters","name","type","required","description","path","string","true","responses","status","meaning","schema","content"]
hash: "fbd056a0ca2a7461220c64e06e1d57a4d1736512287220199d5b496af8f9a935"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/oauth2/clients/{client_id}","chunkId":"reference/api/enterprise#delete-oauth2-client-registration-rfc-7592"},{"kind":"code","literal":"DELETE /oauth2/clients/{client_id}","chunkId":"reference/api/enterprise#delete-oauth2-client-registration-rfc-7592"},{"kind":"code","literal":"client_id","chunkId":"reference/api/enterprise#delete-oauth2-client-registration-rfc-7592"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#delete-oauth2-client-registration-rfc-7592"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#delete-oauth2-client-registration-rfc-7592"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/enterprise#delete-oauth2-client-registration-rfc-7592"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/enterprise#delete-oauth2-client-registration-rfc-7592"}]
sources: [{"chunkId":"reference/api/enterprise#delete-oauth2-client-registration-rfc-7592","url":"/docs/reference/api/enterprise#delete-oauth2-client-registration-rfc-7592","anchor":"delete-oauth2-client-registration-rfc-7592"}]
---

Deletes a dynamically registered OAuth2 client under the RFC 7592 client management protocol.
