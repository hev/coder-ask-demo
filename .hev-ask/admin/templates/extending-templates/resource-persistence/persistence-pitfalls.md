---
id: "admin/templates/extending-templates/resource-persistence#persistence-pitfalls"
title: "Resource Persistence"
heading: "Persistence pitfalls"
group: "Administration"
order: 503
url: "/docs/admin/templates/extending-templates/resource-persistence#persistence-pitfalls"
anchor: "persistence-pitfalls"
terms: ["persistence","pitfalls","warns","keying","persistent","resource","mutable","attributes","like","workspace","owner","username","causes","terraform","recreate","wipe","value","changes","recommends","immutable","avoiding","name","renaming","allowed","data","coder","docker","volume","home","survive","until","deleted","template","admin","block","allow","renames","take","example","coderworkspace"]
hash: "64434aeab0e1dd5f1b40dee5d43e95ab15b72a8edd35e9065716ca137e7f703e"
mode: "agent-primary"
facts: [{"kind":"code","literal":"data \"coder_workspace\" \"me\" {\n}\n\nresource \"docker_volume\" \"home_volume\" {\n  name = \"coder-${data.coder_workspace.me.owner}-home\"\n}","chunkId":"admin/templates/extending-templates/resource-persistence#persistence-pitfalls"},{"kind":"code","literal":"data \"coder_workspace\" \"me\" {\n}\n\nresource \"docker_volume\" \"home_volume\" {\n  # This volume will survive until the Workspace is deleted or the template\n  # admin changes this resource block.\n  name = \"coder-${data.coder_workspace.id}-home\"\n}","chunkId":"admin/templates/extending-templates/resource-persistence#persistence-pitfalls"},{"kind":"code","literal":"coder_workspace.me.owner","chunkId":"admin/templates/extending-templates/resource-persistence#persistence-pitfalls"},{"kind":"code","literal":"coder_workspace.me.owner_id","chunkId":"admin/templates/extending-templates/resource-persistence#persistence-pitfalls"},{"kind":"code","literal":"coder_workspace.me.id","chunkId":"admin/templates/extending-templates/resource-persistence#persistence-pitfalls"},{"kind":"code","literal":"coder_workspace.me.name","chunkId":"admin/templates/extending-templates/resource-persistence#persistence-pitfalls"},{"kind":"code","literal":"CODER_ALLOW_WORKSPACE_RENAMES","chunkId":"admin/templates/extending-templates/resource-persistence#persistence-pitfalls"},{"kind":"code","literal":"--allow-workspace-renames","chunkId":"admin/templates/extending-templates/resource-persistence#persistence-pitfalls"}]
sources: [{"chunkId":"admin/templates/extending-templates/resource-persistence#persistence-pitfalls","url":"/docs/admin/templates/extending-templates/resource-persistence#persistence-pitfalls","anchor":"persistence-pitfalls"}]
---

Warns that keying a persistent resource on mutable attributes like the workspace owner's username causes Terraform to recreate (and wipe) the resource if the value changes, and recommends using immutable IDs and avoiding the workspace name when workspace renaming is allowed.
