---
id: "admin/templates/extending-templates/provider-authentication"
title: "Provider Authentication"
heading: null
group: "Administration"
order: 487
url: "/docs/admin/templates/extending-templates/provider-authentication"
anchor: null
terms: ["explains","coder","provisioner","authenticates","provider","apis","provision","workspaces","strongly","cautioning","against","storing","secrets","templates","preferring","server","environment","already","authenticated","credentials","disk","variables","rather","passing","parameters","lists","platforms","whose","terraform","providers","support","environments","registry","authenticate","caution","store","assume","every","user","cleartext"]
hash: "d717f14f69fd65582f0d808e42726d4cd56d8f9f1341a659f61d13f5dd8ee16c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"~/.aws/credentials","chunkId":"admin/templates/extending-templates/provider-authentication"},{"kind":"value","literal":"registry.terraform.io","chunkId":"admin/templates/extending-templates/provider-authentication"}]
sources: [{"chunkId":"admin/templates/extending-templates/provider-authentication","url":"/docs/admin/templates/extending-templates/provider-authentication","anchor":null}]
---

Explains how the Coder provisioner authenticates with provider APIs to provision workspaces, strongly cautioning against storing secrets in templates and preferring to run the Coder server in an environment already authenticated with the provider (via credentials on disk or environment variables) rather than passing credentials as parameters; lists platforms whose Terraform providers support authenticated environments.
