---
id: "admin/templates/extending-templates/parameters#mutability"
title: "Build Parameters"
heading: "Mutability"
group: "Administration"
order: 463
url: "/docs/admin/templates/extending-templates/parameters#mutability"
anchor: "mutability"
terms: ["mutability","explains","immutable","parameters","only","first","creating","workspace","updating","template","version","preventing","users","changing","fragile","resources","like","volumes","regions","create","button","disabled","until","required","incompatible","resolved","data","coder","parameter","region","name","description","hosted","mutable","false","default","east","these","situations","time"]
hash: "bae639798b735602f16689c8252117658b595feb228cf9595381817078439aca"
mode: "agent-primary"
facts: [{"kind":"code","literal":"data \"coder_parameter\" \"region\" {\n  name        = \"Region\"\n  description = \"Region where the workspace is hosted\"\n  mutable     = false\n  default     = \"us-east-1\"\n}","chunkId":"admin/templates/extending-templates/parameters#mutability"}]
sources: [{"chunkId":"admin/templates/extending-templates/parameters#mutability","url":"/docs/admin/templates/extending-templates/parameters#mutability","anchor":"mutability"}]
---

Explains that immutable parameters can only be set when first creating a workspace or when updating to a new template version, preventing users from changing fragile resources like volumes and regions, and that the create button is disabled until required or incompatible parameters are resolved.
