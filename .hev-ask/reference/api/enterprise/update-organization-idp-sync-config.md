---
id: "reference/api/enterprise#update-organization-idp-sync-config"
title: "Enterprise"
heading: "Update organization IdP Sync config"
group: "Reference"
order: 1287
url: "/docs/reference/api/enterprise#update-organization-idp-sync-config"
anchor: "update-organization-idp-sync-config"
terms: ["update","organization","sync","config","patches","deployment","wide","configuration","including","claim","field","default","assignment","example","request","curl","patch","http","coder","server","8080","settings","idpsync","content","type","application","json","accept","session","token","assign","true","string","mapping","property1","property2","body","section","codersdk","patchorganizationidpsyncconfigrequest"]
hash: "9f528b1269e2eb43b30644cc1141a2af49ca7b2e27e82ba4c2f4294effd6fbb1"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/settings/idpsync/organization/config \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#update-organization-idp-sync-config"},{"kind":"code","literal":"{\n  \"assign_default\": true,\n  \"field\": \"string\"\n}","chunkId":"reference/api/enterprise#update-organization-idp-sync-config"},{"kind":"code","literal":"{\n  \"field\": \"string\",\n  \"mapping\": {\n    \"property1\": [\n      \"string\"\n    ],\n    \"property2\": [\n      \"string\"\n    ]\n  },\n  \"organization_assign_default\": true\n}","chunkId":"reference/api/enterprise#update-organization-idp-sync-config"},{"kind":"code","literal":"PATCH /api/v2/settings/idpsync/organization/config","chunkId":"reference/api/enterprise#update-organization-idp-sync-config"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#update-organization-idp-sync-config"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#update-organization-idp-sync-config"},{"kind":"value","literal":"codersdk.PatchOrganizationIDPSyncConfigRequest","chunkId":"reference/api/enterprise#update-organization-idp-sync-config"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#update-organization-idp-sync-config"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#update-organization-idp-sync-config"},{"kind":"value","literal":"codersdk.OrganizationSyncSettings","chunkId":"reference/api/enterprise#update-organization-idp-sync-config"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#update-organization-idp-sync-config"}]
sources: [{"chunkId":"reference/api/enterprise#update-organization-idp-sync-config","url":"/docs/reference/api/enterprise#update-organization-idp-sync-config","anchor":"update-organization-idp-sync-config"}]
---

Patches the deployment-wide organization IdP sync configuration, including the claim field and default assignment.
