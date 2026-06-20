---
id: "reference/api/templates#get-templates-by-organization-and-template-name"
title: "Templates"
heading: "Get templates by organization and template name"
group: "Reference"
order: 1950
url: "/docs/reference/api/templates#get-templates-by-organization-and-template-name"
anchor: "get-templates-by-organization-and-template-name"
terms: ["templates","organization","template","name","returns","single","looked","example","request","curl","http","coder","server","8080","organizations","templatename","accept","application","json","session","token","section","tools","ietf","codersdk","code","samples","apikey","parameters","type","required","description","path","string","uuid","true","responses","response","activeusercount","activeversionid"]
hash: "50ebfc4f0d572fd718f37af20dda6a3b9440589e52484c5f7756047e2895e589"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/organizations/{organization}/templates/{templatename} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#get-templates-by-organization-and-template-name"},{"kind":"code","literal":"GET /api/v2/organizations/{organization}/templates/{templatename}","chunkId":"reference/api/templates#get-templates-by-organization-and-template-name"},{"kind":"code","literal":"organization","chunkId":"reference/api/templates#get-templates-by-organization-and-template-name"},{"kind":"code","literal":"templatename","chunkId":"reference/api/templates#get-templates-by-organization-and-template-name"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#get-templates-by-organization-and-template-name"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#get-templates-by-organization-and-template-name"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#get-templates-by-organization-and-template-name"},{"kind":"value","literal":"codersdk.Template","chunkId":"reference/api/templates#get-templates-by-organization-and-template-name"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#get-templates-by-organization-and-template-name"}]
sources: [{"chunkId":"reference/api/templates#get-templates-by-organization-and-template-name","url":"/docs/reference/api/templates#get-templates-by-organization-and-template-name","anchor":"get-templates-by-organization-and-template-name"}]
---

Returns a single template looked up by organization and template name.
