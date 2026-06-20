---
id: "reference/api/enterprise#get-template-acls"
title: "Enterprise"
heading: "Get template ACLs"
group: "Reference"
order: 1248
url: "/docs/reference/api/enterprise#get-template-acls"
anchor: "get-template-acls"
terms: ["template","acls","returns","access","control","list","listing","users","groups","granted","admin","permissions","example","request","curl","http","coder","server","8080","templates","accept","application","json","session","token","section","tools","ietf","codersdk","templateacl","code","samples","apikey","parameters","name","type","required","description","path","string"]
hash: "f38ddd4c8bcc739177b140bc1dd36c1ecf15251ad782405331fe75533c6d53bf"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/templates/{template}/acl \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-template-acls"},{"kind":"code","literal":"GET /api/v2/templates/{template}/acl","chunkId":"reference/api/enterprise#get-template-acls"},{"kind":"code","literal":"template","chunkId":"reference/api/enterprise#get-template-acls"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-template-acls"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-template-acls"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-template-acls"},{"kind":"value","literal":"codersdk.TemplateACL","chunkId":"reference/api/enterprise#get-template-acls"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-template-acls"}]
sources: [{"chunkId":"reference/api/enterprise#get-template-acls","url":"/docs/reference/api/enterprise#get-template-acls","anchor":"get-template-acls"}]
---

Returns the access-control list for a template, listing the users and groups granted use or admin permissions.
