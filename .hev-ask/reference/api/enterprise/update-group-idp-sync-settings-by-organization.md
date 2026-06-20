---
id: "reference/api/enterprise#update-group-idp-sync-settings-by-organization"
title: "Enterprise"
heading: "Update group IdP Sync settings by organization"
group: "Reference"
order: 1282
url: "/docs/reference/api/enterprise#update-group-idp-sync-settings-by-organization"
anchor: "update-group-idp-sync-settings-by-organization"
terms: ["update","group","sync","settings","organization","replaces","full","including","field","mappings","regex","filter","example","request","curl","patch","http","coder","server","8080","organizations","idpsync","groups","content","type","application","json","accept","session","token","auto","create","missing","true","string","legacy","name","mapping","property1","property2"]
hash: "3257e6e3228257d55356cbbf28dd782d7a7d82e006ebb561b0a0a23770d5b274"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/organizations/{organization}/settings/idpsync/groups \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#update-group-idp-sync-settings-by-organization"},{"kind":"code","literal":"{\n  \"auto_create_missing_groups\": true,\n  \"field\": \"string\",\n  \"legacy_group_name_mapping\": {\n    \"property1\": \"string\",\n    \"property2\": \"string\"\n  },\n  \"mapping\": {\n    \"property1\": [\n      \"string\"\n    ],\n    \"property2\": [\n      \"string\"\n    ]\n  },\n  \"regex_filter\": {}\n}","chunkId":"reference/api/enterprise#update-group-idp-sync-settings-by-organization"},{"kind":"code","literal":"PATCH /api/v2/organizations/{organization}/settings/idpsync/groups","chunkId":"reference/api/enterprise#update-group-idp-sync-settings-by-organization"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#update-group-idp-sync-settings-by-organization"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#update-group-idp-sync-settings-by-organization"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#update-group-idp-sync-settings-by-organization"},{"kind":"value","literal":"codersdk.GroupSyncSettings","chunkId":"reference/api/enterprise#update-group-idp-sync-settings-by-organization"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#update-group-idp-sync-settings-by-organization"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#update-group-idp-sync-settings-by-organization"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#update-group-idp-sync-settings-by-organization"}]
sources: [{"chunkId":"reference/api/enterprise#update-group-idp-sync-settings-by-organization","url":"/docs/reference/api/enterprise#update-group-idp-sync-settings-by-organization","anchor":"update-group-idp-sync-settings-by-organization"}]
---

Replaces an organization's full group IdP sync settings, including field, mappings, and regex filter.
