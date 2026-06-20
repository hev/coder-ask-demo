---
id: "reference/api/templates#get-template-version-by-organization-template-and-name"
title: "Templates"
heading: "Get template version by organization, template, and name"
group: "Reference"
order: 1942
url: "/docs/reference/api/templates#get-template-version-by-organization-template-and-name"
anchor: "get-template-version-by-organization-template-and-name"
terms: ["template","version","organization","name","returns","looked","example","request","curl","http","coder","server","8080","organizations","templates","templatename","versions","templateversionname","accept","application","json","session","token","section","tools","ietf","codersdk","templateversion","code","samples","apikey","parameters","type","required","description","path","string","uuid","true","responses"]
hash: "4260cee68022a8a6f441b75e231fa9df432f486666ebc1b649186bb83ed411b1"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/organizations/{organization}/templates/{templatename}/versions/{templateversionname} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#get-template-version-by-organization-template-and-name"},{"kind":"code","literal":"GET /api/v2/organizations/{organization}/templates/{templatename}/versions/{templateversionname}","chunkId":"reference/api/templates#get-template-version-by-organization-template-and-name"},{"kind":"code","literal":"organization","chunkId":"reference/api/templates#get-template-version-by-organization-template-and-name"},{"kind":"code","literal":"templatename","chunkId":"reference/api/templates#get-template-version-by-organization-template-and-name"},{"kind":"code","literal":"templateversionname","chunkId":"reference/api/templates#get-template-version-by-organization-template-and-name"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#get-template-version-by-organization-template-and-name"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#get-template-version-by-organization-template-and-name"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#get-template-version-by-organization-template-and-name"},{"kind":"value","literal":"codersdk.TemplateVersion","chunkId":"reference/api/templates#get-template-version-by-organization-template-and-name"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#get-template-version-by-organization-template-and-name"}]
sources: [{"chunkId":"reference/api/templates#get-template-version-by-organization-template-and-name","url":"/docs/reference/api/templates#get-template-version-by-organization-template-and-name","anchor":"get-template-version-by-organization-template-and-name"}]
---

Returns a template version looked up by organization, template, and version name.
