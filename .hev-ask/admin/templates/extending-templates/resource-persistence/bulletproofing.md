---
id: "admin/templates/extending-templates/resource-persistence#bulletproofing"
title: "Resource Persistence"
heading: "Bulletproofing"
group: "Administration"
order: 501
url: "/docs/admin/templates/extending-templates/resource-persistence#bulletproofing"
anchor: "bulletproofing"
terms: ["bulletproofing","explains","even","persistent","resource","keyed","immutable","rebuilt","name","format","attributes","change","shows","lifecycle","ignore","changes","directive","prevent","terraform","ever","recreating","until","block","workspace","deleted","data","coder","docker","volume","home","survive","either","entire","developer","hashicorp","depends","exclusively","other","would","cause"]
hash: "40232a07d2695fcb8db61a83b2e20168cf4affdf5a3be5e5f0d378ead15b4af0"
mode: "agent-primary"
facts: [{"kind":"code","literal":"data \"coder_workspace\" \"me\" {\n}\n\nresource \"docker_volume\" \"home_volume\" {\n  # This resource will survive until either the entire block is deleted\n  # or the workspace is.\n  name = \"coder-${data.coder_workspace.me.id}-home\"\n  lifecycle {\n    ignore_changes = all\n  }\n}","chunkId":"admin/templates/extending-templates/resource-persistence#bulletproofing"},{"kind":"code","literal":"name","chunkId":"admin/templates/extending-templates/resource-persistence#bulletproofing"},{"kind":"code","literal":"ignore_changes = all","chunkId":"admin/templates/extending-templates/resource-persistence#bulletproofing"},{"kind":"code","literal":"lifecycle","chunkId":"admin/templates/extending-templates/resource-persistence#bulletproofing"},{"kind":"value","literal":"developer.hashicorp.com","chunkId":"admin/templates/extending-templates/resource-persistence#bulletproofing"}]
sources: [{"chunkId":"admin/templates/extending-templates/resource-persistence#bulletproofing","url":"/docs/admin/templates/extending-templates/resource-persistence#bulletproofing","anchor":"bulletproofing"}]
---

Explains that even a persistent resource keyed on immutable IDs can be rebuilt if its name format or attributes change, and shows using a lifecycle ignore-changes-all directive to prevent Terraform from ever recreating a resource until its block or workspace is deleted.
