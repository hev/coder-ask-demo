---
id: "reference/api/templates#get-template-settings-by-id"
title: "Templates"
heading: "Get template settings by ID"
group: "Reference"
order: 1939
url: "/docs/reference/api/templates#get-template-settings-by-id"
anchor: "get-template-settings-by-id"
terms: ["template","settings","returns","configurable","example","request","curl","http","coder","server","8080","templates","accept","application","json","session","token","section","tools","ietf","codersdk","code","samples","apikey","parameters","name","type","required","description","path","string","uuid","true","responses","response","activeusercount","activeversionid","eae64611","bd53","4a80"]
hash: "e7fd7a039c480abdbe00c7cf098798d96c1bfbde6e3e4cfe27df28fd6217cc90"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/templates/{template} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#get-template-settings-by-id"},{"kind":"code","literal":"GET /api/v2/templates/{template}","chunkId":"reference/api/templates#get-template-settings-by-id"},{"kind":"code","literal":"template","chunkId":"reference/api/templates#get-template-settings-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#get-template-settings-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#get-template-settings-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#get-template-settings-by-id"},{"kind":"value","literal":"codersdk.Template","chunkId":"reference/api/templates#get-template-settings-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#get-template-settings-by-id"}]
sources: [{"chunkId":"reference/api/templates#get-template-settings-by-id","url":"/docs/reference/api/templates#get-template-settings-by-id","anchor":"get-template-settings-by-id"}]
---

Returns a template's configurable settings by its ID.
