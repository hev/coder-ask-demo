---
id: "admin/templates/extending-templates/variables#default-value"
title: "Terraform Variables"
heading: "Default value"
group: "Administration"
order: 505
url: "/docs/admin/templates/extending-templates/variables#default-value"
anchor: "default-value"
terms: ["default","value","explains","variable","must","provided","first","push","either","command","line","argument","property","after","values","stored","template","version","managed","settings","clarifies","pushes","operate","resolved","rather","defaults","tfvars","file","override","coder","image","newimage","templates","need","name","terraform","upon","adding","mandatory","provide"]
hash: "c42d11b7594eeed6430b9a8932e9bcf835dac7585730527abbb74a7cfb57614e"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder_image = newimage:tag","chunkId":"admin/templates/extending-templates/variables#default-value"},{"kind":"code","literal":"coder templates push my-template -y # no need to use --var","chunkId":"admin/templates/extending-templates/variables#default-value"},{"kind":"code","literal":"default","chunkId":"admin/templates/extending-templates/variables#default-value"},{"kind":"code","literal":"--var name=value","chunkId":"admin/templates/extending-templates/variables#default-value"},{"kind":"code","literal":"terraform.tfvars","chunkId":"admin/templates/extending-templates/variables#default-value"}]
sources: [{"chunkId":"admin/templates/extending-templates/variables#default-value","url":"/docs/admin/templates/extending-templates/variables#default-value","anchor":"default-value"}]
---

Explains that a variable value must be provided on first push, either via a command-line argument or a default property, after which values are stored per template version and managed in template settings; clarifies that pushes operate on resolved values rather than defaults, and that a tfvars file can override template variable settings.
