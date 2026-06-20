---
id: "admin/templates/extending-templates/prebuilt-workspaces#enable-prebuilt-workspaces-for-template-presets"
title: "Prebuilt workspaces"
heading: "Enable prebuilt workspaces for template presets"
group: "Administration"
order: 471
url: "/docs/admin/templates/extending-templates/prebuilt-workspaces#enable-prebuilt-workspaces-for-template-presets"
anchor: "enable-prebuilt-workspaces-for-template-presets"
terms: ["enable","prebuilt","workspaces","template","presets","explains","enabling","prebuilds","adding","block","inside","workspace","preset","number","instances","maintain","optional","expiration","policy","cleans","unclaimed","after","publishing","coder","maintains","desired","count","through","reconciliation","loop","within","coderworkspacepreset","definition","identify","deployment","should","optionally","configure","expirationpolicy","time"]
hash: "23609c61cd7f5849b245a21c89f7e27d7f748fd2a5fd89ebf096f2fd09a43123"
mode: "agent-primary"
facts: [{"kind":"code","literal":"prebuilds","chunkId":"admin/templates/extending-templates/prebuilt-workspaces#enable-prebuilt-workspaces-for-template-presets"},{"kind":"code","literal":"coder_workspace_preset","chunkId":"admin/templates/extending-templates/prebuilt-workspaces#enable-prebuilt-workspaces-for-template-presets"},{"kind":"code","literal":"expiration_policy","chunkId":"admin/templates/extending-templates/prebuilt-workspaces#enable-prebuilt-workspaces-for-template-presets"},{"kind":"code","literal":"instances","chunkId":"admin/templates/extending-templates/prebuilt-workspaces#enable-prebuilt-workspaces-for-template-presets"},{"kind":"code","literal":"ttl","chunkId":"admin/templates/extending-templates/prebuilt-workspaces#enable-prebuilt-workspaces-for-template-presets"}]
sources: [{"chunkId":"admin/templates/extending-templates/prebuilt-workspaces#enable-prebuilt-workspaces-for-template-presets","url":"/docs/admin/templates/extending-templates/prebuilt-workspaces#enable-prebuilt-workspaces-for-template-presets","anchor":"enable-prebuilt-workspaces-for-template-presets"}]
---

Explains enabling prebuilds by adding a prebuilds block inside a workspace preset to set the number of instances to maintain, with an optional expiration policy TTL that cleans up unclaimed prebuilds; after publishing, Coder maintains the desired count through its reconciliation loop.
