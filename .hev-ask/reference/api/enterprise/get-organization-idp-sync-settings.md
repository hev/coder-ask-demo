---
id: "reference/api/enterprise#get-organization-idp-sync-settings"
title: "Enterprise"
heading: "Get organization IdP Sync settings"
group: "Reference"
order: 1246
url: "/docs/reference/api/enterprise#get-organization-idp-sync-settings"
anchor: "get-organization-idp-sync-settings"
terms: ["organization","sync","settings","returns","deployment","wide","including","claim","field","mappings","default","assignment","example","request","curl","http","coder","server","8080","idpsync","accept","application","json","session","token","string","mapping","property1","property2","assign","true","section","tools","ietf","codersdk","organizationsyncsettings","code","samples","apikey","responses"]
hash: "0e3c795da257c3b8d107fb8f03320ee5a117ae42588814fb73bcbe22a309ceb2"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/settings/idpsync/organization \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-organization-idp-sync-settings"},{"kind":"code","literal":"{\n  \"field\": \"string\",\n  \"mapping\": {\n    \"property1\": [\n      \"string\"\n    ],\n    \"property2\": [\n      \"string\"\n    ]\n  },\n  \"organization_assign_default\": true\n}","chunkId":"reference/api/enterprise#get-organization-idp-sync-settings"},{"kind":"code","literal":"GET /api/v2/settings/idpsync/organization","chunkId":"reference/api/enterprise#get-organization-idp-sync-settings"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-organization-idp-sync-settings"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-organization-idp-sync-settings"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-organization-idp-sync-settings"},{"kind":"value","literal":"codersdk.OrganizationSyncSettings","chunkId":"reference/api/enterprise#get-organization-idp-sync-settings"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-organization-idp-sync-settings"}]
sources: [{"chunkId":"reference/api/enterprise#get-organization-idp-sync-settings","url":"/docs/reference/api/enterprise#get-organization-idp-sync-settings","anchor":"get-organization-idp-sync-settings"}]
---

Returns the deployment-wide organization IdP sync settings, including claim field, mappings, and default assignment.
