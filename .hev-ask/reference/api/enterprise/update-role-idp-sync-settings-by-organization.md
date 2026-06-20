---
id: "reference/api/enterprise#update-role-idp-sync-settings-by-organization"
title: "Enterprise"
heading: "Update role IdP Sync settings by organization"
group: "Reference"
order: 1292
url: "/docs/reference/api/enterprise#update-role-idp-sync-settings-by-organization"
anchor: "update-role-idp-sync-settings-by-organization"
terms: ["update","role","sync","settings","organization","replaces","full","including","field","mappings","example","request","curl","patch","http","coder","server","8080","organizations","idpsync","roles","content","type","application","json","accept","session","token","string","mapping","property1","property2","body","section","codersdk","rolesyncsettings","tools","ietf","code","samples"]
hash: "c9a99030f7ec5d8492714dc86be64d417dd87f37c8b8b1b979c8cc346a37fd97"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/organizations/{organization}/settings/idpsync/roles \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#update-role-idp-sync-settings-by-organization"},{"kind":"code","literal":"{\n  \"field\": \"string\",\n  \"mapping\": {\n    \"property1\": [\n      \"string\"\n    ],\n    \"property2\": [\n      \"string\"\n    ]\n  }\n}","chunkId":"reference/api/enterprise#update-role-idp-sync-settings-by-organization"},{"kind":"code","literal":"PATCH /api/v2/organizations/{organization}/settings/idpsync/roles","chunkId":"reference/api/enterprise#update-role-idp-sync-settings-by-organization"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#update-role-idp-sync-settings-by-organization"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#update-role-idp-sync-settings-by-organization"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#update-role-idp-sync-settings-by-organization"},{"kind":"value","literal":"codersdk.RoleSyncSettings","chunkId":"reference/api/enterprise#update-role-idp-sync-settings-by-organization"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#update-role-idp-sync-settings-by-organization"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#update-role-idp-sync-settings-by-organization"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#update-role-idp-sync-settings-by-organization"}]
sources: [{"chunkId":"reference/api/enterprise#update-role-idp-sync-settings-by-organization","url":"/docs/reference/api/enterprise#update-role-idp-sync-settings-by-organization","anchor":"update-role-idp-sync-settings-by-organization"}]
---

Replaces an organization's full role IdP sync settings, including field and role mappings.
