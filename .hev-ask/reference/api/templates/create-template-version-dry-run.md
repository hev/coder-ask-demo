---
id: "reference/api/templates#create-template-version-dry-run"
title: "Templates"
heading: "Create template version dry-run"
group: "Reference"
order: 1927
url: "/docs/reference/api/templates#create-template-version-dry-run"
anchor: "create-template-version-dry-run"
terms: ["create","template","version","starts","provisioner","validate","parameters","resources","without","building","workspace","example","request","curl","post","http","coder","server","8080","templateversions","templateversion","content","type","application","json","accept","session","token","rich","parameter","values","name","string","value","user","variable","body","section","codersdk","createtemplateversiondryrunrequest"]
hash: "05812eba30e754008c7098331a8f94297225cc3d8c13f47497a821f713293ea4"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/templateversions/{templateversion}/dry-run \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#create-template-version-dry-run"},{"kind":"code","literal":"{\n  \"rich_parameter_values\": [\n    {\n      \"name\": \"string\",\n      \"value\": \"string\"\n    }\n  ],\n  \"user_variable_values\": [\n    {\n      \"name\": \"string\",\n      \"value\": \"string\"\n    }\n  ],\n  \"workspace_name\": \"string\"\n}","chunkId":"reference/api/templates#create-template-version-dry-run"},{"kind":"code","literal":"POST /api/v2/templateversions/{templateversion}/dry-run","chunkId":"reference/api/templates#create-template-version-dry-run"},{"kind":"code","literal":"templateversion","chunkId":"reference/api/templates#create-template-version-dry-run"},{"kind":"code","literal":"body","chunkId":"reference/api/templates#create-template-version-dry-run"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#create-template-version-dry-run"},{"kind":"value","literal":"codersdk.CreateTemplateVersionDryRunRequest","chunkId":"reference/api/templates#create-template-version-dry-run"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#create-template-version-dry-run"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/templates#create-template-version-dry-run"},{"kind":"value","literal":"codersdk.ProvisionerJob","chunkId":"reference/api/templates#create-template-version-dry-run"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/templates#create-template-version-dry-run"}]
sources: [{"chunkId":"reference/api/templates#create-template-version-dry-run","url":"/docs/reference/api/templates#create-template-version-dry-run","anchor":"create-template-version-dry-run"}]
---

Starts a dry-run provisioner job for a template version to validate its parameters and resources without building a workspace.
