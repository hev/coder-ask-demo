---
id: "reference/api/enterprise#update-organization-idp-sync-settings"
title: "Enterprise"
heading: "Update organization IdP Sync settings"
group: "Reference"
order: 1289
url: "/docs/reference/api/enterprise#update-organization-idp-sync-settings"
anchor: "update-organization-idp-sync-settings"
terms: ["update","organization","sync","settings","replaces","deployment","wide","including","field","mappings","default","assignment","example","request","curl","patch","http","coder","server","8080","idpsync","content","type","application","json","accept","session","token","string","mapping","property1","property2","assign","true","body","section","codersdk","organizationsyncsettings","tools","ietf"]
hash: "99b7a7f9cf93faebecf38331ed92e0cda5619362aee4aedc5b3e1f05ea4324fb"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/settings/idpsync/organization \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#update-organization-idp-sync-settings"},{"kind":"code","literal":"{\n  \"field\": \"string\",\n  \"mapping\": {\n    \"property1\": [\n      \"string\"\n    ],\n    \"property2\": [\n      \"string\"\n    ]\n  },\n  \"organization_assign_default\": true\n}","chunkId":"reference/api/enterprise#update-organization-idp-sync-settings"},{"kind":"code","literal":"PATCH /api/v2/settings/idpsync/organization","chunkId":"reference/api/enterprise#update-organization-idp-sync-settings"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#update-organization-idp-sync-settings"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#update-organization-idp-sync-settings"},{"kind":"value","literal":"codersdk.OrganizationSyncSettings","chunkId":"reference/api/enterprise#update-organization-idp-sync-settings"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#update-organization-idp-sync-settings"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#update-organization-idp-sync-settings"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#update-organization-idp-sync-settings"}]
sources: [{"chunkId":"reference/api/enterprise#update-organization-idp-sync-settings","url":"/docs/reference/api/enterprise#update-organization-idp-sync-settings","anchor":"update-organization-idp-sync-settings"}]
---

Replaces the deployment-wide organization IdP sync settings, including field, mappings, and default assignment.
