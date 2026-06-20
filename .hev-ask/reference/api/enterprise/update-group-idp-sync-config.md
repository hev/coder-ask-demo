---
id: "reference/api/enterprise#update-group-idp-sync-config"
title: "Enterprise"
heading: "Update group IdP Sync config"
group: "Reference"
order: 1280
url: "/docs/reference/api/enterprise#update-group-idp-sync-config"
anchor: "update-group-idp-sync-config"
terms: ["update","group","sync","config","patches","configuration","organization","such","claim","field","auto","create","behavior","example","request","curl","patch","http","coder","server","8080","organizations","settings","idpsync","groups","content","type","application","json","accept","session","token","missing","true","string","regex","filter","legacy","name","mapping"]
hash: "692c60310e223f9071b21923d630941fbb8ab5a483a13cc45525559b7edf042b"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/organizations/{organization}/settings/idpsync/groups/config \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#update-group-idp-sync-config"},{"kind":"code","literal":"{\n  \"auto_create_missing_groups\": true,\n  \"field\": \"string\",\n  \"regex_filter\": {}\n}","chunkId":"reference/api/enterprise#update-group-idp-sync-config"},{"kind":"code","literal":"{\n  \"auto_create_missing_groups\": true,\n  \"field\": \"string\",\n  \"legacy_group_name_mapping\": {\n    \"property1\": \"string\",\n    \"property2\": \"string\"\n  },\n  \"mapping\": {\n    \"property1\": [\n      \"string\"\n    ],\n    \"property2\": [\n      \"string\"\n    ]\n  },\n  \"regex_filter\": {}\n}","chunkId":"reference/api/enterprise#update-group-idp-sync-config"},{"kind":"code","literal":"PATCH /api/v2/organizations/{organization}/settings/idpsync/groups/config","chunkId":"reference/api/enterprise#update-group-idp-sync-config"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#update-group-idp-sync-config"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#update-group-idp-sync-config"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#update-group-idp-sync-config"},{"kind":"value","literal":"codersdk.PatchGroupIDPSyncConfigRequest","chunkId":"reference/api/enterprise#update-group-idp-sync-config"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#update-group-idp-sync-config"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#update-group-idp-sync-config"},{"kind":"value","literal":"codersdk.GroupSyncSettings","chunkId":"reference/api/enterprise#update-group-idp-sync-config"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#update-group-idp-sync-config"}]
sources: [{"chunkId":"reference/api/enterprise#update-group-idp-sync-config","url":"/docs/reference/api/enterprise#update-group-idp-sync-config","anchor":"update-group-idp-sync-config"}]
---

Patches the group IdP sync configuration for an organization, such as the claim field and auto-create behavior.
