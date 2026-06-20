---
id: "admin/templates/extending-templates/variables"
title: "Terraform Variables"
heading: null
group: "Administration"
order: 504
url: "/docs/admin/templates/extending-templates/variables"
anchor: null
terms: ["introduces","terraform","template","variables","controlled","authors","unlike","parameters","workspace","users","customize","cannot","modify","native","support","covers","string","number","bool","while","other","types","treated","strings","marked","sensitive","variable","cloud","type","description","service","default","1234567890","true","list","developer","hashicorp","manage","state","coder"]
hash: "d1ab0d21f7ade062d19fa81ef727873375930c2ac06799bbd437d43a6db3ed3c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"variable \"CLOUD_API_KEY\" {\n  type        = string\n  description = \"API key for the service\"\n  default     = \"1234567890\"\n  sensitive   = true\n}","chunkId":"admin/templates/extending-templates/variables"},{"kind":"code","literal":"string","chunkId":"admin/templates/extending-templates/variables"},{"kind":"code","literal":"number","chunkId":"admin/templates/extending-templates/variables"},{"kind":"code","literal":"bool","chunkId":"admin/templates/extending-templates/variables"},{"kind":"code","literal":"list(string)","chunkId":"admin/templates/extending-templates/variables"},{"kind":"code","literal":"map(any)","chunkId":"admin/templates/extending-templates/variables"},{"kind":"value","literal":"developer.hashicorp.com","chunkId":"admin/templates/extending-templates/variables"}]
sources: [{"chunkId":"admin/templates/extending-templates/variables","url":"/docs/admin/templates/extending-templates/variables","anchor":null}]
---

Introduces Terraform template variables, which are controlled by template authors (unlike parameters, which workspace users customize) so users cannot modify them; native support covers string, number, and bool, while other types are treated as strings, and variables can be marked sensitive.
