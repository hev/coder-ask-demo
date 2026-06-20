---
id: "reference/api/enterprise#get-the-available-idp-sync-claim-fields"
title: "Enterprise"
heading: "Get the available idp sync claim fields"
group: "Reference"
order: 1250
url: "/docs/reference/api/enterprise#get-the-available-idp-sync-claim-fields"
anchor: "get-the-available-idp-sync-claim-fields"
terms: ["available","sync","claim","fields","returns","list","field","names","configuration","deployment","level","example","request","curl","http","coder","server","8080","settings","idpsync","accept","application","json","session","token","string","organization","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","uuid"]
hash: "0126d6b981f96818a7bcb54cb89d78b0c49be4452715bdeefdc5709550de182f"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/settings/idpsync/available-fields \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-the-available-idp-sync-claim-fields"},{"kind":"code","literal":"[\n  \"string\"\n]","chunkId":"reference/api/enterprise#get-the-available-idp-sync-claim-fields"},{"kind":"code","literal":"GET /api/v2/settings/idpsync/available-fields","chunkId":"reference/api/enterprise#get-the-available-idp-sync-claim-fields"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#get-the-available-idp-sync-claim-fields"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-the-available-idp-sync-claim-fields"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-the-available-idp-sync-claim-fields"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-the-available-idp-sync-claim-fields"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-the-available-idp-sync-claim-fields"}]
sources: [{"chunkId":"reference/api/enterprise#get-the-available-idp-sync-claim-fields","url":"/docs/reference/api/enterprise#get-the-available-idp-sync-claim-fields","anchor":"get-the-available-idp-sync-claim-fields"}]
---

Returns the list of IdP claim field names available for sync configuration at the deployment level.
