---
id: "admin/users/idp-sync#organization-sync"
title: "IdP Sync"
heading: "Organization Sync"
group: "Administration"
order: 608
url: "/docs/admin/users/idp-sync#organization-sync"
anchor: "organization-sync"
terms: ["organization","sync","describes","synchronizing","membership","claims","adds","removes","users","organizations","login","match","covers","dashboard","configuration","json","payload","fields","field","mapping","uuid","assign","default","caution","keep","assignment","enabled","https","coder","example","settings","show","product","868e9b76","dc6e","46ab","be74","a891e9bd784b","cbdcf774","9412"]
hash: "910fc754eb165476849d6f574aea8f465c0728f7bde598efe359dee7967e2b56"
mode: "agent-primary"
facts: [{"kind":"code","literal":"https://[coder.example.com]/api/v2/organizations","chunkId":"admin/users/idp-sync#organization-sync"},{"kind":"code","literal":"coder organization settings show org-sync\n   {\n      \"field\": \"organizations\",\n      \"mapping\": {\n         \"product\": [\"868e9b76-dc6e-46ab-be74-a891e9bd784b\", \"cbdcf774-9412-4118-8cd9-b3f502c84dfb\"]\n      },\n      \"organization_assign_default\": true\n   }","chunkId":"admin/users/idp-sync#organization-sync"},{"kind":"code","literal":"coder organization settings set org-sync \u003c settings.json\n   {\n      \"field\": \"organizations\",\n      \"mapping\": {\n         \"product\": [\n            \"868e5b23-dc6e-46ab-be74-a891e9bd784b\",\n            \"cbdcf774-4123-4118-8cd9-b3f502c84dfb\"\n         ],\n         \"sales\": [\n            \"d79144d9-b30a-555a-9af8-7dac83b2q4ec\",\n         ]\n      },\n      \"organization_assign_default\": true\n   }","chunkId":"admin/users/idp-sync#organization-sync"},{"kind":"code","literal":"settings.json","chunkId":"admin/users/idp-sync#organization-sync"},{"kind":"code","literal":"\"\"","chunkId":"admin/users/idp-sync#organization-sync"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/users/idp-sync#organization-sync"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/users/idp-sync#organization-sync"},{"kind":"value","literal":"idp-org-sync.png","chunkId":"admin/users/idp-sync#organization-sync"}]
sources: [{"chunkId":"admin/users/idp-sync#organization-sync","url":"/docs/admin/users/idp-sync#organization-sync","anchor":"organization-sync"}]
---

Describes synchronizing organization membership from IdP claims, which adds and removes users from organizations on login to match the IdP. Covers dashboard and CLI configuration, the JSON payload fields (field, mapping by UUID, and assign-default), and the caution to keep the default-organization assignment enabled.
