---
id: "reference/api/enterprise#update-role-idp-sync-config"
title: "Enterprise"
heading: "Update role IdP Sync config"
group: "Reference"
order: 1290
url: "/docs/reference/api/enterprise#update-role-idp-sync-config"
anchor: "update-role-idp-sync-config"
terms: ["update","role","sync","config","patches","organization","configuration","such","claim","field","example","request","curl","patch","http","coder","server","8080","organizations","settings","idpsync","roles","content","type","application","json","accept","session","token","string","mapping","property1","property2","body","section","codersdk","patchroleidpsyncconfigrequest","tools","ietf","rolesyncsettings"]
hash: "bb912efb6f6c80282ca000ac8a404a5919f8f1219723b75e6340548773490fcc"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/organizations/{organization}/settings/idpsync/roles/config \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#update-role-idp-sync-config"},{"kind":"code","literal":"{\n  \"field\": \"string\"\n}","chunkId":"reference/api/enterprise#update-role-idp-sync-config"},{"kind":"code","literal":"{\n  \"field\": \"string\",\n  \"mapping\": {\n    \"property1\": [\n      \"string\"\n    ],\n    \"property2\": [\n      \"string\"\n    ]\n  }\n}","chunkId":"reference/api/enterprise#update-role-idp-sync-config"},{"kind":"code","literal":"PATCH /api/v2/organizations/{organization}/settings/idpsync/roles/config","chunkId":"reference/api/enterprise#update-role-idp-sync-config"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#update-role-idp-sync-config"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#update-role-idp-sync-config"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#update-role-idp-sync-config"},{"kind":"value","literal":"codersdk.PatchRoleIDPSyncConfigRequest","chunkId":"reference/api/enterprise#update-role-idp-sync-config"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#update-role-idp-sync-config"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#update-role-idp-sync-config"},{"kind":"value","literal":"codersdk.RoleSyncSettings","chunkId":"reference/api/enterprise#update-role-idp-sync-config"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#update-role-idp-sync-config"}]
sources: [{"chunkId":"reference/api/enterprise#update-role-idp-sync-config","url":"/docs/reference/api/enterprise#update-role-idp-sync-config","anchor":"update-role-idp-sync-config"}]
---

Patches an organization's role IdP sync configuration, such as the claim field.
