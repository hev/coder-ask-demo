---
id: "reference/api/enterprise#update-group-idp-sync-mapping"
title: "Enterprise"
heading: "Update group IdP Sync mapping"
group: "Reference"
order: 1281
url: "/docs/reference/api/enterprise#update-group-idp-sync-mapping"
anchor: "update-group-idp-sync-mapping"
terms: ["update","group","sync","mapping","adds","removes","individual","entries","organization","example","request","curl","patch","http","coder","server","8080","organizations","settings","idpsync","groups","content","type","application","json","accept","session","token","gets","string","given","remove","auto","create","missing","true","field","legacy","name","property1"]
hash: "c446571f45aca6865b5fe29e26fb15d6833f8372c3427c15632644bc67542bc1"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/organizations/{organization}/settings/idpsync/groups/mapping \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#update-group-idp-sync-mapping"},{"kind":"code","literal":"{\n  \"add\": [\n    {\n      \"gets\": \"string\",\n      \"given\": \"string\"\n    }\n  ],\n  \"remove\": [\n    {\n      \"gets\": \"string\",\n      \"given\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/enterprise#update-group-idp-sync-mapping"},{"kind":"code","literal":"{\n  \"auto_create_missing_groups\": true,\n  \"field\": \"string\",\n  \"legacy_group_name_mapping\": {\n    \"property1\": \"string\",\n    \"property2\": \"string\"\n  },\n  \"mapping\": {\n    \"property1\": [\n      \"string\"\n    ],\n    \"property2\": [\n      \"string\"\n    ]\n  },\n  \"regex_filter\": {}\n}","chunkId":"reference/api/enterprise#update-group-idp-sync-mapping"},{"kind":"code","literal":"PATCH /api/v2/organizations/{organization}/settings/idpsync/groups/mapping","chunkId":"reference/api/enterprise#update-group-idp-sync-mapping"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#update-group-idp-sync-mapping"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#update-group-idp-sync-mapping"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#update-group-idp-sync-mapping"},{"kind":"value","literal":"codersdk.PatchGroupIDPSyncMappingRequest","chunkId":"reference/api/enterprise#update-group-idp-sync-mapping"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#update-group-idp-sync-mapping"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#update-group-idp-sync-mapping"},{"kind":"value","literal":"codersdk.GroupSyncSettings","chunkId":"reference/api/enterprise#update-group-idp-sync-mapping"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#update-group-idp-sync-mapping"}]
sources: [{"chunkId":"reference/api/enterprise#update-group-idp-sync-mapping","url":"/docs/reference/api/enterprise#update-group-idp-sync-mapping","anchor":"update-group-idp-sync-mapping"}]
---

Adds or removes individual entries in an organization's group IdP sync mapping.
