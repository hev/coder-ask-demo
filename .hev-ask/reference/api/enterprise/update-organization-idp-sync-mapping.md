---
id: "reference/api/enterprise#update-organization-idp-sync-mapping"
title: "Enterprise"
heading: "Update organization IdP Sync mapping"
group: "Reference"
order: 1288
url: "/docs/reference/api/enterprise#update-organization-idp-sync-mapping"
anchor: "update-organization-idp-sync-mapping"
terms: ["update","organization","sync","mapping","adds","removes","individual","entries","deployment","wide","example","request","curl","patch","http","coder","server","8080","settings","idpsync","content","type","application","json","accept","session","token","gets","string","given","remove","field","property1","property2","assign","default","true","body","section","codersdk"]
hash: "719c786e3968f9077f14e1926e05f230be2dcd07cda870dcd9712607fdd0488e"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/settings/idpsync/organization/mapping \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#update-organization-idp-sync-mapping"},{"kind":"code","literal":"{\n  \"add\": [\n    {\n      \"gets\": \"string\",\n      \"given\": \"string\"\n    }\n  ],\n  \"remove\": [\n    {\n      \"gets\": \"string\",\n      \"given\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/enterprise#update-organization-idp-sync-mapping"},{"kind":"code","literal":"{\n  \"field\": \"string\",\n  \"mapping\": {\n    \"property1\": [\n      \"string\"\n    ],\n    \"property2\": [\n      \"string\"\n    ]\n  },\n  \"organization_assign_default\": true\n}","chunkId":"reference/api/enterprise#update-organization-idp-sync-mapping"},{"kind":"code","literal":"PATCH /api/v2/settings/idpsync/organization/mapping","chunkId":"reference/api/enterprise#update-organization-idp-sync-mapping"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#update-organization-idp-sync-mapping"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#update-organization-idp-sync-mapping"},{"kind":"value","literal":"codersdk.PatchOrganizationIDPSyncMappingRequest","chunkId":"reference/api/enterprise#update-organization-idp-sync-mapping"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#update-organization-idp-sync-mapping"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#update-organization-idp-sync-mapping"},{"kind":"value","literal":"codersdk.OrganizationSyncSettings","chunkId":"reference/api/enterprise#update-organization-idp-sync-mapping"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#update-organization-idp-sync-mapping"}]
sources: [{"chunkId":"reference/api/enterprise#update-organization-idp-sync-mapping","url":"/docs/reference/api/enterprise#update-organization-idp-sync-mapping","anchor":"update-organization-idp-sync-mapping"}]
---

Adds or removes individual entries in the deployment-wide organization IdP sync mapping.
