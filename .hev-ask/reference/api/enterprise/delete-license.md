---
id: "reference/api/enterprise#delete-license"
title: "Enterprise"
heading: "Delete license"
group: "Reference"
order: 1221
url: "/docs/reference/api/enterprise#delete-license"
anchor: "delete-license"
terms: ["delete","license","deletes","numeric","removing","entitlements","deployment","example","request","curl","http","coder","server","8080","licenses","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","string","number","true","responses","status","meaning","schema","perform","operation","must","authenticated"]
hash: "cec5e357da1d62093632156ecf68f6d6a6a965f9476bda4e531453cbcd54d3c7"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/licenses/{id} \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#delete-license"},{"kind":"code","literal":"DELETE /api/v2/licenses/{id}","chunkId":"reference/api/enterprise#delete-license"},{"kind":"code","literal":"id","chunkId":"reference/api/enterprise#delete-license"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#delete-license"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#delete-license"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#delete-license"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#delete-license"}]
sources: [{"chunkId":"reference/api/enterprise#delete-license","url":"/docs/reference/api/enterprise#delete-license","anchor":"delete-license"}]
---

Deletes a license by its numeric ID, removing its entitlements from the deployment.
