---
id: "tutorials/best-practices/speed-up-templates#set-up-terraform-provider-caching"
title: "Speed up your workspaces"
heading: "Set up Terraform provider caching"
group: "Tutorials"
order: 2599
url: "/docs/tutorials/best-practices/speed-up-templates#set-up-terraform-provider-caching"
anchor: "set-up-terraform-provider-caching"
terms: ["terraform","provider","caching","avoid","redownloading","providers","every","build","generate","lock","file","running","init","locally","pushing","template","ensure","coder","cache","directory","persists","across","restarts","cached","versions","reused","templates","pull","push","workspace","examine","attempt","download","latest","version","unless","constrained","specific","exposes","mechanism"]
hash: "d6bef72f7fe87bdff2be5c14e7f8c41ab893522af34f7092d941e54a42731ca7"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder templates pull \u003ctemplate\u003e","chunkId":"tutorials/best-practices/speed-up-templates#set-up-terraform-provider-caching"},{"kind":"code","literal":"terraform init","chunkId":"tutorials/best-practices/speed-up-templates#set-up-terraform-provider-caching"},{"kind":"code","literal":"coder templates push \u003ctemplate\u003e","chunkId":"tutorials/best-practices/speed-up-templates#set-up-terraform-provider-caching"},{"kind":"code","literal":".terraform.lock.hcl","chunkId":"tutorials/best-practices/speed-up-templates#set-up-terraform-provider-caching"},{"kind":"code","literal":"CODER_CACHE_DIRECTORY","chunkId":"tutorials/best-practices/speed-up-templates#set-up-terraform-provider-caching"},{"kind":"flag","literal":"--cache-dir","chunkId":"tutorials/best-practices/speed-up-templates#set-up-terraform-provider-caching"}]
sources: [{"chunkId":"tutorials/best-practices/speed-up-templates#set-up-terraform-provider-caching","url":"/docs/tutorials/best-practices/speed-up-templates#set-up-terraform-provider-caching","anchor":"set-up-terraform-provider-caching"}]
---

To avoid redownloading Terraform providers on every build, generate a provider lock file by running terraform init locally and pushing it with the template, and ensure Coder's cache directory persists across restarts so cached provider versions are reused.
