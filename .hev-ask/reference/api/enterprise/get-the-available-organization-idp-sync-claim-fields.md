---
id: "reference/api/enterprise#get-the-available-organization-idp-sync-claim-fields"
title: "Enterprise"
heading: "Get the available organization idp sync claim fields"
group: "Reference"
order: 1251
url: "/docs/reference/api/enterprise#get-the-available-organization-idp-sync-claim-fields"
anchor: "get-the-available-organization-idp-sync-claim-fields"
terms: ["available","organization","sync","claim","fields","returns","field","names","configuration","scoped","specific","example","request","curl","http","coder","server","8080","organizations","settings","idpsync","accept","application","json","session","token","string","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","uuid"]
hash: "570354650f7196fbf1f770a108d00168c91a47d3a7a2327cac91445bd97b2fd4"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/organizations/{organization}/settings/idpsync/available-fields \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-the-available-organization-idp-sync-claim-fields"},{"kind":"code","literal":"[\n  \"string\"\n]","chunkId":"reference/api/enterprise#get-the-available-organization-idp-sync-claim-fields"},{"kind":"code","literal":"GET /api/v2/organizations/{organization}/settings/idpsync/available-fields","chunkId":"reference/api/enterprise#get-the-available-organization-idp-sync-claim-fields"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#get-the-available-organization-idp-sync-claim-fields"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-the-available-organization-idp-sync-claim-fields"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-the-available-organization-idp-sync-claim-fields"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-the-available-organization-idp-sync-claim-fields"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-the-available-organization-idp-sync-claim-fields"}]
sources: [{"chunkId":"reference/api/enterprise#get-the-available-organization-idp-sync-claim-fields","url":"/docs/reference/api/enterprise#get-the-available-organization-idp-sync-claim-fields","anchor":"get-the-available-organization-idp-sync-claim-fields"}]
---

Returns the IdP claim field names available for sync configuration scoped to a specific organization.
