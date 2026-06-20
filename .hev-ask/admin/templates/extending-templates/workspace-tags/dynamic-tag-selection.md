---
id: "admin/templates/extending-templates/workspace-tags#dynamic-tag-selection"
title: "Workspace Tags"
heading: "Dynamic tag selection"
group: "Administration"
order: 519
url: "/docs/admin/templates/extending-templates/workspace-tags#dynamic-tag-selection"
anchor: "dynamic-tag-selection"
terms: ["dynamic","selection","provides","sample","workspace","tags","data","resource","mixing","static","values","parameter","driven","runtime","formatted","string","project","conditional","cache","legend","explaining","coder","custom","zone","developers","selector","value","name","feature","enabled","true","github","here","coderworkspacetags","specified","customworkspacetags","coderparameter","runtimeselector","projectid","projectname"]
hash: "f936eb32171bab23add93d18fd02ac2d9a38b3f0285b71ba12edd40f584edf1c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"data \"coder_workspace_tags\" \"custom_workspace_tags\" {\n  tags = {\n    \"az\"          = var.az\n    \"zone\"        = \"developers\"\n    \"runtime\"     = data.coder_parameter.runtime_selector.value\n    \"project_id\"  = \"PROJECT_${data.coder_parameter.project_name.value}\"\n    \"cache\"       = data.coder_parameter.feature_cache_enabled.value == \"true\" ? \"with-cache\" : \"no-cache\"\n  }\n}","chunkId":"admin/templates/extending-templates/workspace-tags#dynamic-tag-selection"},{"kind":"code","literal":"coder_workspace_tags","chunkId":"admin/templates/extending-templates/workspace-tags#dynamic-tag-selection"},{"kind":"code","literal":"zone","chunkId":"admin/templates/extending-templates/workspace-tags#dynamic-tag-selection"},{"kind":"code","literal":"developers","chunkId":"admin/templates/extending-templates/workspace-tags#dynamic-tag-selection"},{"kind":"code","literal":"runtime","chunkId":"admin/templates/extending-templates/workspace-tags#dynamic-tag-selection"},{"kind":"code","literal":"coder_parameter","chunkId":"admin/templates/extending-templates/workspace-tags#dynamic-tag-selection"},{"kind":"code","literal":"runtime_selector","chunkId":"admin/templates/extending-templates/workspace-tags#dynamic-tag-selection"},{"kind":"code","literal":"project_id","chunkId":"admin/templates/extending-templates/workspace-tags#dynamic-tag-selection"},{"kind":"code","literal":"project_name","chunkId":"admin/templates/extending-templates/workspace-tags#dynamic-tag-selection"},{"kind":"code","literal":"cache","chunkId":"admin/templates/extending-templates/workspace-tags#dynamic-tag-selection"},{"kind":"code","literal":"feature_cache_enabled","chunkId":"admin/templates/extending-templates/workspace-tags#dynamic-tag-selection"},{"kind":"value","literal":"github.com","chunkId":"admin/templates/extending-templates/workspace-tags#dynamic-tag-selection"}]
sources: [{"chunkId":"admin/templates/extending-templates/workspace-tags#dynamic-tag-selection","url":"/docs/admin/templates/extending-templates/workspace-tags#dynamic-tag-selection","anchor":"dynamic-tag-selection"}]
---

Provides a sample workspace-tags data resource mixing static values, parameter-driven runtime selection, a formatted-string project ID, and an HCL conditional cache tag, with a legend explaining each tag.
