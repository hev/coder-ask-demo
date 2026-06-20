---
id: "reference/api/enterprise#get-group-idp-sync-settings-by-organization"
title: "Enterprise"
heading: "Get group IdP Sync settings by organization"
group: "Reference"
order: 1236
url: "/docs/reference/api/enterprise#get-group-idp-sync-settings-by-organization"
anchor: "get-group-idp-sync-settings-by-organization"
terms: ["group","sync","settings","organization","returns","including","claim","field","mappings","auto","create","behavior","regex","filter","example","request","curl","http","coder","server","8080","organizations","idpsync","groups","accept","application","json","session","token","missing","true","string","legacy","name","mapping","property1","property2","section","tools","ietf"]
hash: "380c7949dc44cf59b602a2c8658b8630cb40b313ba6376314f36995ff248aaf2"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/organizations/{organization}/settings/idpsync/groups \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-group-idp-sync-settings-by-organization"},{"kind":"code","literal":"{\n  \"auto_create_missing_groups\": true,\n  \"field\": \"string\",\n  \"legacy_group_name_mapping\": {\n    \"property1\": \"string\",\n    \"property2\": \"string\"\n  },\n  \"mapping\": {\n    \"property1\": [\n      \"string\"\n    ],\n    \"property2\": [\n      \"string\"\n    ]\n  },\n  \"regex_filter\": {}\n}","chunkId":"reference/api/enterprise#get-group-idp-sync-settings-by-organization"},{"kind":"code","literal":"GET /api/v2/organizations/{organization}/settings/idpsync/groups","chunkId":"reference/api/enterprise#get-group-idp-sync-settings-by-organization"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#get-group-idp-sync-settings-by-organization"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-group-idp-sync-settings-by-organization"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-group-idp-sync-settings-by-organization"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-group-idp-sync-settings-by-organization"},{"kind":"value","literal":"codersdk.GroupSyncSettings","chunkId":"reference/api/enterprise#get-group-idp-sync-settings-by-organization"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-group-idp-sync-settings-by-organization"}]
sources: [{"chunkId":"reference/api/enterprise#get-group-idp-sync-settings-by-organization","url":"/docs/reference/api/enterprise#get-group-idp-sync-settings-by-organization","anchor":"get-group-idp-sync-settings-by-organization"}]
---

Returns the group IdP sync settings for an organization, including claim field, mappings, auto-create behavior, and regex filter.
