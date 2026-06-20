---
id: "reference/api/enterprise#get-role-idp-sync-settings-by-organization"
title: "Enterprise"
heading: "Get role IdP Sync settings by organization"
group: "Reference"
order: 1247
url: "/docs/reference/api/enterprise#get-role-idp-sync-settings-by-organization"
anchor: "get-role-idp-sync-settings-by-organization"
terms: ["role","sync","settings","organization","returns","including","claim","field","mappings","example","request","curl","http","coder","server","8080","organizations","idpsync","roles","accept","application","json","session","token","string","mapping","property1","property2","section","tools","ietf","codersdk","rolesyncsettings","code","samples","apikey","parameters","name","type","required"]
hash: "ad236e593ec024c9537ff338a091047730e7db2df3ea20b0497bac4c474cd49f"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/organizations/{organization}/settings/idpsync/roles \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-role-idp-sync-settings-by-organization"},{"kind":"code","literal":"{\n  \"field\": \"string\",\n  \"mapping\": {\n    \"property1\": [\n      \"string\"\n    ],\n    \"property2\": [\n      \"string\"\n    ]\n  }\n}","chunkId":"reference/api/enterprise#get-role-idp-sync-settings-by-organization"},{"kind":"code","literal":"GET /api/v2/organizations/{organization}/settings/idpsync/roles","chunkId":"reference/api/enterprise#get-role-idp-sync-settings-by-organization"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#get-role-idp-sync-settings-by-organization"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-role-idp-sync-settings-by-organization"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-role-idp-sync-settings-by-organization"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-role-idp-sync-settings-by-organization"},{"kind":"value","literal":"codersdk.RoleSyncSettings","chunkId":"reference/api/enterprise#get-role-idp-sync-settings-by-organization"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-role-idp-sync-settings-by-organization"}]
sources: [{"chunkId":"reference/api/enterprise#get-role-idp-sync-settings-by-organization","url":"/docs/reference/api/enterprise#get-role-idp-sync-settings-by-organization","anchor":"get-role-idp-sync-settings-by-organization"}]
---

Returns the role IdP sync settings for an organization, including the claim field and role mappings.
