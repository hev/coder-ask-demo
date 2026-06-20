---
id: "reference/api/enterprise#delete-provisioner-key"
title: "Enterprise"
heading: "Delete provisioner key"
group: "Reference"
order: 1226
url: "/docs/reference/api/enterprise#delete-provisioner-key"
anchor: "delete-provisioner-key"
terms: ["delete","provisioner","deletes","named","organization","invalidating","daemons","authenticated","example","request","curl","http","coder","server","8080","organizations","provisionerkeys","provisionerkey","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","string","true","responses","status","meaning","schema","content","perform"]
hash: "83dbe3d30602e5592a1d1bc724b3e6c35b8d3dd314eb2ff5840290499b0f9bca"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/organizations/{organization}/provisionerkeys/{provisionerkey} \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#delete-provisioner-key"},{"kind":"code","literal":"DELETE /api/v2/organizations/{organization}/provisionerkeys/{provisionerkey}","chunkId":"reference/api/enterprise#delete-provisioner-key"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#delete-provisioner-key"},{"kind":"code","literal":"provisionerkey","chunkId":"reference/api/enterprise#delete-provisioner-key"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#delete-provisioner-key"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#delete-provisioner-key"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/enterprise#delete-provisioner-key"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/enterprise#delete-provisioner-key"}]
sources: [{"chunkId":"reference/api/enterprise#delete-provisioner-key","url":"/docs/reference/api/enterprise#delete-provisioner-key","anchor":"delete-provisioner-key"}]
---

Deletes a named provisioner key from an organization, invalidating daemons that authenticated with it.
