---
id: "reference/api/enterprise#update-role-idp-sync-mapping"
title: "Enterprise"
heading: "Update role IdP Sync mapping"
group: "Reference"
order: 1291
url: "/docs/reference/api/enterprise#update-role-idp-sync-mapping"
anchor: "update-role-idp-sync-mapping"
terms: ["update","role","sync","mapping","adds","removes","individual","entries","organization","example","request","curl","patch","http","coder","server","8080","organizations","settings","idpsync","roles","content","type","application","json","accept","session","token","gets","string","given","remove","field","property1","property2","body","section","codersdk","patchroleidpsyncmappingrequest","tools"]
hash: "a0c6ec592df1405b2a565e9f62f78eba39320af9ed2772f3e04cd0acdebe983a"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/organizations/{organization}/settings/idpsync/roles/mapping \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#update-role-idp-sync-mapping"},{"kind":"code","literal":"{\n  \"add\": [\n    {\n      \"gets\": \"string\",\n      \"given\": \"string\"\n    }\n  ],\n  \"remove\": [\n    {\n      \"gets\": \"string\",\n      \"given\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/enterprise#update-role-idp-sync-mapping"},{"kind":"code","literal":"{\n  \"field\": \"string\",\n  \"mapping\": {\n    \"property1\": [\n      \"string\"\n    ],\n    \"property2\": [\n      \"string\"\n    ]\n  }\n}","chunkId":"reference/api/enterprise#update-role-idp-sync-mapping"},{"kind":"code","literal":"PATCH /api/v2/organizations/{organization}/settings/idpsync/roles/mapping","chunkId":"reference/api/enterprise#update-role-idp-sync-mapping"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#update-role-idp-sync-mapping"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#update-role-idp-sync-mapping"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#update-role-idp-sync-mapping"},{"kind":"value","literal":"codersdk.PatchRoleIDPSyncMappingRequest","chunkId":"reference/api/enterprise#update-role-idp-sync-mapping"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#update-role-idp-sync-mapping"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#update-role-idp-sync-mapping"},{"kind":"value","literal":"codersdk.RoleSyncSettings","chunkId":"reference/api/enterprise#update-role-idp-sync-mapping"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#update-role-idp-sync-mapping"}]
sources: [{"chunkId":"reference/api/enterprise#update-role-idp-sync-mapping","url":"/docs/reference/api/enterprise#update-role-idp-sync-mapping","anchor":"update-role-idp-sync-mapping"}]
---

Adds or removes individual entries in an organization's role IdP sync mapping.
