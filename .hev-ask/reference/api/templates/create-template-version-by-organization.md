---
id: "reference/api/templates#create-template-version-by-organization"
title: "Templates"
heading: "Create template version by organization"
group: "Reference"
order: 1926
url: "/docs/reference/api/templates#create-template-version-by-organization"
anchor: "create-template-version-by-organization"
terms: ["create","template","version","organization","creates","within","typically","uploaded","source","example","request","curl","post","http","coder","server","8080","organizations","templateversions","content","type","application","json","accept","session","token","body","section","codersdk","createtemplateversionrequest","tools","ietf","templateversion","code","samples","apikey","parameter","exampleid","string","fileid"]
hash: "994aec06807bf77625bd8e8c82a34e0a59f2d0479c49581f7ed888e71ce77f47"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/organizations/{organization}/templateversions \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#create-template-version-by-organization"},{"kind":"code","literal":"POST /api/v2/organizations/{organization}/templateversions","chunkId":"reference/api/templates#create-template-version-by-organization"},{"kind":"code","literal":"organization","chunkId":"reference/api/templates#create-template-version-by-organization"},{"kind":"code","literal":"body","chunkId":"reference/api/templates#create-template-version-by-organization"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#create-template-version-by-organization"},{"kind":"value","literal":"codersdk.CreateTemplateVersionRequest","chunkId":"reference/api/templates#create-template-version-by-organization"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#create-template-version-by-organization"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/templates#create-template-version-by-organization"},{"kind":"value","literal":"codersdk.TemplateVersion","chunkId":"reference/api/templates#create-template-version-by-organization"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/templates#create-template-version-by-organization"}]
sources: [{"chunkId":"reference/api/templates#create-template-version-by-organization","url":"/docs/reference/api/templates#create-template-version-by-organization","anchor":"create-template-version-by-organization"}]
---

Creates a new template version within an organization, typically from uploaded template source.
