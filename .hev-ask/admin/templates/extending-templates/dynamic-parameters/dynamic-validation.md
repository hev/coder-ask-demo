---
id: "admin/templates/extending-templates/dynamic-parameters#dynamic-validation"
title: "Dynamic Parameters"
heading: "Dynamic Validation"
group: "Administration"
order: 426
url: "/docs/admin/templates/extending-templates/dynamic-parameters#dynamic-validation"
anchor: "dynamic-validation"
terms: ["dynamic","validation","explains","parameter","reference","other","parameters","values","enabling","dynamically","computed","defaults","limits","shows","premium","identity","aware","patterns","conditionally","expose","change","based","workspace","owner","roles","groups","read","data","source","2026","warn","provisionerd","nixos","executor","some","terraform","modules","were","archived","template"]
hash: "5ac5957c4014d8c8e667925cc9d8d8c4741fe538094cd909667ac38efe002d30"
mode: "agent-primary"
facts: [{"kind":"code","literal":"[API] 2026-01-29 22:00:22.691 [warn]  provisionerd-nixos-0.executor: some (or all) terraform modules were not archived, template will have reduced function  skipped_modules=large:git::https://github.com/coder/large-module.git","chunkId":"admin/templates/extending-templates/dynamic-parameters#dynamic-validation"},{"kind":"code","literal":"coder_workspace_owner","chunkId":"admin/templates/extending-templates/dynamic-parameters#dynamic-validation"},{"kind":"code","literal":"count","chunkId":"admin/templates/extending-templates/dynamic-parameters#dynamic-validation"},{"kind":"value","literal":"playground.coder.app","chunkId":"admin/templates/extending-templates/dynamic-parameters#dynamic-validation"},{"kind":"value","literal":"registry.terraform.io","chunkId":"admin/templates/extending-templates/dynamic-parameters#dynamic-validation"}]
sources: [{"chunkId":"admin/templates/extending-templates/dynamic-parameters#dynamic-validation","url":"/docs/admin/templates/extending-templates/dynamic-parameters#dynamic-validation","anchor":"dynamic-validation"}]
---

Explains that a parameter's validation can reference other parameters' values, enabling dynamically computed defaults and min/max limits, and shows premium identity-aware patterns that conditionally expose or change parameters based on the workspace owner's roles and groups read from the owner data source.
