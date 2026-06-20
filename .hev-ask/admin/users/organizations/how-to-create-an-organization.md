---
id: "admin/users/organizations#how-to-create-an-organization"
title: "Organizations"
heading: "How to create an organization"
group: "Administration"
order: 643
url: "/docs/admin/users/organizations#how-to-create-an-organization"
anchor: "how-to-create-an-organization"
terms: ["create","organization","walks","through","creating","requires","premium","license","owner","role","deploy","dedicated","provisioner","template","members","users","workspaces","belong","multiple","organizations","coder","keys","data","cluster","platform","successfully","created","save","authentication","token","shown","again","omitted","export","https","daemon","provisionerd","start","name","githubusercontent"]
hash: "6f0822477835d2284676679023b397e80f20c5dc84a2c75f04fca1b3c9af1e1f"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder provisioner keys create data-cluster-key --org data-platform\n   Successfully created provisioner key data-cluster! Save this authentication token, it will not be shown again.\n\n   \u003c key omitted \u003e","chunkId":"admin/users/organizations#how-to-create-an-organization"},{"kind":"code","literal":"export CODER_URL=https://\u003cyour-coder-url\u003e\n   export CODER_PROVISIONER_DAEMON_KEY=\u003ckey\u003e\n   coder provisionerd start --org \u003corg-name\u003e","chunkId":"admin/users/organizations#how-to-create-an-organization"},{"kind":"code","literal":"Owner","chunkId":"admin/users/organizations#how-to-create-an-organization"},{"kind":"code","literal":"data-platform","chunkId":"admin/users/organizations#how-to-create-an-organization"},{"kind":"value","literal":"v2.16","chunkId":"admin/users/organizations#how-to-create-an-organization"},{"kind":"value","literal":"coder.com","chunkId":"admin/users/organizations#how-to-create-an-organization"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/users/organizations#how-to-create-an-organization"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/users/organizations#how-to-create-an-organization"},{"kind":"value","literal":"template-org-picker.png","chunkId":"admin/users/organizations#how-to-create-an-organization"},{"kind":"value","literal":"workspace-list.png","chunkId":"admin/users/organizations#how-to-create-an-organization"}]
sources: [{"chunkId":"admin/users/organizations#how-to-create-an-organization","url":"/docs/admin/users/organizations#how-to-create-an-organization","anchor":"how-to-create-an-organization"}]
---

Walks through creating an organization (requires v2.16+ with a Premium license and the Owner role): create the org, deploy a dedicated provisioner with a provisioner key, create a template, add members, and have users create workspaces. Users can belong to multiple organizations.
