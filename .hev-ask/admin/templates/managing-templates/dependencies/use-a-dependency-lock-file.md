---
id: "admin/templates/managing-templates/dependencies#use-a-dependency-lock-file"
title: "Template Dependencies"
heading: "Use a Dependency Lock File"
group: "Administration"
order: 535
url: "/docs/admin/templates/managing-templates/dependencies#use-a-dependency-lock-file"
anchor: "use-a-dependency-lock-file"
terms: ["dependency","lock","file","explains","terraform","created","running","init","subsequent","workspace","builds","same","provider","versions","pushed","stored","template","recommended","committed","version","control","updated","upgrade","need","change","coder","templates","push","developer","hashicorp","allows","creating","track","were","selected","previously","ensure","next","build","uses"]
hash: "fbd1069066a3ddf203d086a2da182beb680e99a31da230fa6a6964829727ec22"
mode: "agent-primary"
facts: [{"kind":"code","literal":"terraform init -upgrade","chunkId":"admin/templates/managing-templates/dependencies#use-a-dependency-lock-file"},{"kind":"code","literal":"terraform init","chunkId":"admin/templates/managing-templates/dependencies#use-a-dependency-lock-file"},{"kind":"code","literal":".terraform.lock.hcl","chunkId":"admin/templates/managing-templates/dependencies#use-a-dependency-lock-file"},{"kind":"code","literal":"coder templates push","chunkId":"admin/templates/managing-templates/dependencies#use-a-dependency-lock-file"},{"kind":"value","literal":"developer.hashicorp.com","chunkId":"admin/templates/managing-templates/dependencies#use-a-dependency-lock-file"}]
sources: [{"chunkId":"admin/templates/managing-templates/dependencies#use-a-dependency-lock-file","url":"/docs/admin/templates/managing-templates/dependencies#use-a-dependency-lock-file","anchor":"use-a-dependency-lock-file"}]
---

Explains using a Terraform dependency lock file (created by running init) so subsequent workspace builds use the same provider versions; the lock file is pushed and stored with the template, recommended to be committed to version control, and updated with an init upgrade when versions need to change.
