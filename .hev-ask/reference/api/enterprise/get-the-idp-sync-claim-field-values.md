---
id: "reference/api/enterprise#get-the-idp-sync-claim-field-values"
title: "Enterprise"
heading: "Get the idp sync claim field values"
group: "Reference"
order: 1252
url: "/docs/reference/api/enterprise#get-the-idp-sync-claim-field-values"
anchor: "get-the-idp-sync-claim-field-values"
terms: ["sync","claim","field","values","returns","observed","given","deployment","level","useful","building","mappings","example","request","curl","http","coder","server","8080","settings","idpsync","claimfield","string","accept","application","json","session","token","organization","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description"]
hash: "74cb2ba305c07567450ab45d529ce1dd03afcb73052a3424d7f7509a63f08af3"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/settings/idpsync/field-values?claimField=string \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-the-idp-sync-claim-field-values"},{"kind":"code","literal":"[\n  \"string\"\n]","chunkId":"reference/api/enterprise#get-the-idp-sync-claim-field-values"},{"kind":"code","literal":"GET /api/v2/settings/idpsync/field-values","chunkId":"reference/api/enterprise#get-the-idp-sync-claim-field-values"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#get-the-idp-sync-claim-field-values"},{"kind":"code","literal":"claimField","chunkId":"reference/api/enterprise#get-the-idp-sync-claim-field-values"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-the-idp-sync-claim-field-values"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-the-idp-sync-claim-field-values"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-the-idp-sync-claim-field-values"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-the-idp-sync-claim-field-values"}]
sources: [{"chunkId":"reference/api/enterprise#get-the-idp-sync-claim-field-values","url":"/docs/reference/api/enterprise#get-the-idp-sync-claim-field-values","anchor":"get-the-idp-sync-claim-field-values"}]
---

Returns the observed values for a given deployment-level IdP claim field, useful for building sync mappings.
