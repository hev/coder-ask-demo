---
id: "reference/api/enterprise#get-the-organization-idp-sync-claim-field-values"
title: "Enterprise"
heading: "Get the organization idp sync claim field values"
group: "Reference"
order: 1253
url: "/docs/reference/api/enterprise#get-the-organization-idp-sync-claim-field-values"
anchor: "get-the-organization-idp-sync-claim-field-values"
terms: ["organization","sync","claim","field","values","returns","observed","given","scoped","specific","example","request","curl","http","coder","server","8080","organizations","settings","idpsync","claimfield","string","accept","application","json","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","uuid"]
hash: "f9ae4ef819ec871e417318183e5a229f45f77003552aac12ece457ef2826dc2c"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/organizations/{organization}/settings/idpsync/field-values?claimField=string \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-the-organization-idp-sync-claim-field-values"},{"kind":"code","literal":"[\n  \"string\"\n]","chunkId":"reference/api/enterprise#get-the-organization-idp-sync-claim-field-values"},{"kind":"code","literal":"GET /api/v2/organizations/{organization}/settings/idpsync/field-values","chunkId":"reference/api/enterprise#get-the-organization-idp-sync-claim-field-values"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#get-the-organization-idp-sync-claim-field-values"},{"kind":"code","literal":"claimField","chunkId":"reference/api/enterprise#get-the-organization-idp-sync-claim-field-values"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-the-organization-idp-sync-claim-field-values"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-the-organization-idp-sync-claim-field-values"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-the-organization-idp-sync-claim-field-values"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-the-organization-idp-sync-claim-field-values"}]
sources: [{"chunkId":"reference/api/enterprise#get-the-organization-idp-sync-claim-field-values","url":"/docs/reference/api/enterprise#get-the-organization-idp-sync-claim-field-values","anchor":"get-the-organization-idp-sync-claim-field-values"}]
---

Returns the observed values for a given IdP claim field scoped to a specific organization.
