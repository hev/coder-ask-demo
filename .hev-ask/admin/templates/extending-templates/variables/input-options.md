---
id: "admin/templates/extending-templates/variables#input-options"
title: "Terraform Variables"
heading: "Input options"
group: "Administration"
order: 506
url: "/docs/admin/templates/extending-templates/variables#input-options"
anchor: "input-options"
terms: ["input","options","lists","ways","supply","terraform","variable","values","coder","manual","variables","settings","inline","command","line","argument","versionable","file","example","yaml","including","json","encoded","value","region","east","bucket","name","magic","zone","types","west","working","configurations","several","providing","manually","directly","during","deployment"]
hash: "0b39456ea1be0d6e2eafa95b401dbc90acfcd02dc63cccab91eb1b5a7e58ea09"
mode: "agent-primary"
facts: [{"kind":"code","literal":"region: us-east-1\nbucket_name: magic\nzone_types: '{\"us-east-1\":\"US East\", \"eu-west-1\": \"EU West\"}'\ncpu: 1","chunkId":"admin/templates/extending-templates/variables#input-options"},{"kind":"code","literal":"--var name=value","chunkId":"admin/templates/extending-templates/variables#input-options"},{"kind":"code","literal":"--variables-file values.yml","chunkId":"admin/templates/extending-templates/variables#input-options"},{"kind":"code","literal":"values.yml","chunkId":"admin/templates/extending-templates/variables#input-options"},{"kind":"code","literal":"region","chunkId":"admin/templates/extending-templates/variables#input-options"},{"kind":"code","literal":"bucket_name","chunkId":"admin/templates/extending-templates/variables#input-options"},{"kind":"code","literal":"zone_types","chunkId":"admin/templates/extending-templates/variables#input-options"},{"kind":"code","literal":"cpu","chunkId":"admin/templates/extending-templates/variables#input-options"}]
sources: [{"chunkId":"admin/templates/extending-templates/variables#input-options","url":"/docs/admin/templates/extending-templates/variables#input-options","anchor":"input-options"}]
---

Lists the ways to supply Terraform variable values via the Coder CLI and UI: manual input, the web UI variables settings, an inline command-line argument, or a versionable variables file, with an example YAML variables file including a JSON-encoded value.
