---
id: "admin/templates/extending-templates/workspace-tags#how-it-works"
title: "Workspace Tags"
heading: "How it Works"
group: "Administration"
order: 520
url: "/docs/admin/templates/extending-templates/workspace-tags#how-it-works"
anchor: "how-it-works"
terms: ["works","explains","coder","statically","analyzes","terraform","template","import","determine","tags","stores","expressions","version","evaluates","provided","variables","parameters","time","workspace","created","illustrated","table","static","variable","parameter","values","versus","creation","region","east","cluster","data","value","order","correctly","defines","coderworkspacetags","needs","know","assign"]
hash: "44bf94e6f5a75b0188abbd70ce091ed37f6534d35d120cff39585093779390a3"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder_workspace_tags","chunkId":"admin/templates/extending-templates/workspace-tags#how-it-works"},{"kind":"code","literal":"{\"region\": \"us\"}","chunkId":"admin/templates/extending-templates/workspace-tags#how-it-works"},{"kind":"code","literal":"{\"az\": var.az}","chunkId":"admin/templates/extending-templates/workspace-tags#how-it-works"},{"kind":"code","literal":"{\"region\": \"us-east\"}","chunkId":"admin/templates/extending-templates/workspace-tags#how-it-works"},{"kind":"code","literal":"{\"cluster\": data.coder_parameter.cluster.value }","chunkId":"admin/templates/extending-templates/workspace-tags#how-it-works"},{"kind":"code","literal":"{\"cluster\": \"dev\"}","chunkId":"admin/templates/extending-templates/workspace-tags#how-it-works"}]
sources: [{"chunkId":"admin/templates/extending-templates/workspace-tags#how-it-works","url":"/docs/admin/templates/extending-templates/workspace-tags#how-it-works","anchor":"how-it-works"}]
---

Explains that Coder statically analyzes the Terraform at template import to determine the job's tags, stores the raw tag expressions for that version, and re-evaluates them with the provided variables and parameters each time a workspace is created, illustrated by a table of static, variable, and parameter values at import versus creation.
