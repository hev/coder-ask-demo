---
id: "admin/templates/extending-templates/parameters#required-and-optional-parameters"
title: "Build Parameters"
heading: "Required and optional parameters"
group: "Administration"
order: 465
url: "/docs/admin/templates/extending-templates/parameters#required-and-optional-parameters"
anchor: "required-and-optional-parameters"
terms: ["required","optional","parameters","explains","parameter","default","user","must","supply","value","before","creating","workspace","empty","allow","leaving","field","blank","data","coder","account","name","description","cloud","mutable","true","base","image","machine","download","ubuntu","latest","dotfiles","repository","doesn","property","provide","coderparameter","accountname","contains"]
hash: "a180237fedbc913316c960e0c287047a96ea06d2f7a110fea4baf3fb31e7c6fd"
mode: "agent-primary"
facts: [{"kind":"code","literal":"data \"coder_parameter\" \"account_name\" {\n  name        = \"Account name\"\n  description = \"Cloud account name\"\n  mutable     = true\n}","chunkId":"admin/templates/extending-templates/parameters#required-and-optional-parameters"},{"kind":"code","literal":"data \"coder_parameter\" \"base_image\" {\n  name        = \"Base image\"\n  description = \"Base machine image to download\"\n  default     = \"ubuntu:latest\"\n}","chunkId":"admin/templates/extending-templates/parameters#required-and-optional-parameters"},{"kind":"code","literal":"data \"coder_parameter\" \"dotfiles_url\" {\n  name        = \"dotfiles URL\"\n  description = \"Git repository with dotfiles\"\n  mutable     = true\n  default     = \"\"\n}","chunkId":"admin/templates/extending-templates/parameters#required-and-optional-parameters"},{"kind":"code","literal":"default","chunkId":"admin/templates/extending-templates/parameters#required-and-optional-parameters"}]
sources: [{"chunkId":"admin/templates/extending-templates/parameters#required-and-optional-parameters","url":"/docs/admin/templates/extending-templates/parameters#required-and-optional-parameters","anchor":"required-and-optional-parameters"}]
---

Explains that a parameter is required when it has no default (the user must supply a value before creating a workspace) and optional when it has a default, and that the default can be set to an empty value to allow leaving the field blank.
