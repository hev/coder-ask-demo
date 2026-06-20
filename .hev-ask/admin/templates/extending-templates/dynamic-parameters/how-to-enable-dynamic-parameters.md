---
id: "admin/templates/extending-templates/dynamic-parameters#how-to-enable-dynamic-parameters"
title: "Dynamic Parameters"
heading: "How to enable Dynamic Parameters"
group: "Administration"
order: 428
url: "/docs/admin/templates/extending-templates/dynamic-parameters#how-to-enable-dynamic-parameters"
anchor: "how-to-enable-dynamic-parameters"
terms: ["enable","dynamic","parameters","explains","enabled","automatically","templates","while","earlier","template","settings","plus","minimum","coder","provider","version","feature","backward","compatible","reverted","disabling","terraform","required","providers","source","githubusercontent","later","below","individual","existing","workspace","creation","option","update","following","block","requiredproviders","enables","some","conditional"]
hash: "b777775ea3fc85649719a2dd02f953cda73f4aa10a67ac5bbc6f26ff7ca2a0ef"
mode: "agent-primary"
facts: [{"kind":"code","literal":"terraform {\n     required_providers {\n       coder = {\n         source = \"coder/coder\"\n         version = \"\u003e=2.4.0\"\n       }\n     }\n   }","chunkId":"admin/templates/extending-templates/dynamic-parameters#how-to-enable-dynamic-parameters"},{"kind":"value","literal":"v2.25.0","chunkId":"admin/templates/extending-templates/dynamic-parameters#how-to-enable-dynamic-parameters"},{"kind":"value","literal":"v2.24","chunkId":"admin/templates/extending-templates/dynamic-parameters#how-to-enable-dynamic-parameters"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/templates/extending-templates/dynamic-parameters#how-to-enable-dynamic-parameters"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/templates/extending-templates/dynamic-parameters#how-to-enable-dynamic-parameters"},{"kind":"value","literal":"dynamic-parameters-ga-settings.png","chunkId":"admin/templates/extending-templates/dynamic-parameters#how-to-enable-dynamic-parameters"},{"kind":"value","literal":"2.4.0","chunkId":"admin/templates/extending-templates/dynamic-parameters#how-to-enable-dynamic-parameters"}]
sources: [{"chunkId":"admin/templates/extending-templates/dynamic-parameters#how-to-enable-dynamic-parameters","url":"/docs/admin/templates/extending-templates/dynamic-parameters#how-to-enable-dynamic-parameters","anchor":"how-to-enable-dynamic-parameters"}]
---

Explains that Dynamic Parameters are enabled automatically for new templates in v2.25.0+, while v2.24 and earlier can opt in per template via settings plus a minimum Coder provider version; the feature is backward compatible and can be reverted by disabling it in template settings.
