---
id: "reference/api/templates#create-template-by-organization"
title: "Templates"
heading: "Create template by organization"
group: "Reference"
order: 1925
url: "/docs/reference/api/templates#create-template-by-organization"
anchor: "create-template-by-organization"
terms: ["create","template","organization","creates","within","initial","version","setting","scheduling","access","lifecycle","options","example","request","curl","post","http","coder","server","8080","organizations","templates","content","type","application","json","accept","session","token","body","section","codersdk","createtemplaterequest","tools","ietf","code","samples","apikey","parameter","activitybumpms"]
hash: "2fd4fcdc0022e48e2a714f595c3a07050075f7c4b2f5552af11c67a01087ca0e"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/organizations/{organization}/templates \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#create-template-by-organization"},{"kind":"code","literal":"POST /api/v2/organizations/{organization}/templates","chunkId":"reference/api/templates#create-template-by-organization"},{"kind":"code","literal":"organization","chunkId":"reference/api/templates#create-template-by-organization"},{"kind":"code","literal":"body","chunkId":"reference/api/templates#create-template-by-organization"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#create-template-by-organization"},{"kind":"value","literal":"codersdk.CreateTemplateRequest","chunkId":"reference/api/templates#create-template-by-organization"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#create-template-by-organization"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#create-template-by-organization"},{"kind":"value","literal":"codersdk.Template","chunkId":"reference/api/templates#create-template-by-organization"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#create-template-by-organization"}]
sources: [{"chunkId":"reference/api/templates#create-template-by-organization","url":"/docs/reference/api/templates#create-template-by-organization","anchor":"create-template-by-organization"}]
---

Creates a new template within an organization from an initial template version, setting scheduling, access, and lifecycle options.
