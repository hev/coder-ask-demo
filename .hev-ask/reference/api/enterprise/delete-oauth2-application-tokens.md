---
id: "reference/api/enterprise#delete-oauth2-application-tokens"
title: "Enterprise"
heading: "Delete OAuth2 application tokens"
group: "Reference"
order: 1224
url: "/docs/reference/api/enterprise#delete-oauth2-application-tokens"
anchor: "delete-oauth2-application-tokens"
terms: ["delete","oauth2","application","tokens","revokes","issued","given","client","example","request","curl","http","coder","server","8080","string","session","token","section","tools","ietf","code","samples","clientid","apikey","parameters","name","type","required","description","query","true","responses","status","meaning","schema","content","perform","operation","must"]
hash: "334c3d718a4a77e837c01856a911d03797afaec064fd714ced77f8b35a63815e"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/oauth2/tokens?client_id=string \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#delete-oauth2-application-tokens"},{"kind":"code","literal":"DELETE /oauth2/tokens","chunkId":"reference/api/enterprise#delete-oauth2-application-tokens"},{"kind":"code","literal":"client_id","chunkId":"reference/api/enterprise#delete-oauth2-application-tokens"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#delete-oauth2-application-tokens"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#delete-oauth2-application-tokens"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/enterprise#delete-oauth2-application-tokens"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/enterprise#delete-oauth2-application-tokens"}]
sources: [{"chunkId":"reference/api/enterprise#delete-oauth2-application-tokens","url":"/docs/reference/api/enterprise#delete-oauth2-application-tokens","anchor":"delete-oauth2-application-tokens"}]
---

Revokes all tokens issued for a given OAuth2 client ID.
