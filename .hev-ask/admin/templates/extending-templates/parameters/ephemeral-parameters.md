---
id: "admin/templates/extending-templates/parameters#ephemeral-parameters"
title: "Build Parameters"
heading: "Ephemeral parameters"
group: "Administration"
order: 462
url: "/docs/admin/templates/extending-templates/parameters#ephemeral-parameters"
anchor: "ephemeral-parameters"
terms: ["ephemeral","parameters","describes","model","behaviors","like","rebuilding","without","cache","restoring","snapshot","settable","create","start","update","restart","persist","after","workspace","stops","data","coder","parameter","force","rebuild","name","type","bool","description","docker","image","rather","cached","mutable","true","default","false","introduced","users","order"]
hash: "9462323275a8f2eb253760bc4e5d3f538fa1065149d02e0512ab2cf2ecfce033"
mode: "agent-primary"
facts: [{"kind":"code","literal":"data \"coder_parameter\" \"force_rebuild\" {\n  name         = \"force_rebuild\"\n  type         = \"bool\"\n  description  = \"Rebuild the Docker image rather than use the cached one.\"\n  mutable      = true\n  default      = false\n  ephemeral    = true\n}","chunkId":"admin/templates/extending-templates/parameters#ephemeral-parameters"}]
sources: [{"chunkId":"admin/templates/extending-templates/parameters#ephemeral-parameters","url":"/docs/admin/templates/extending-templates/parameters#ephemeral-parameters","anchor":"ephemeral-parameters"}]
---

Describes ephemeral parameters, which model one-off behaviors like rebuilding without cache or restoring from a snapshot; they are settable on create, start, update, or restart but do not persist after the workspace stops.
