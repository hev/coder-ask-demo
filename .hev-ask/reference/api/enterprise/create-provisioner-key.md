---
id: "reference/api/enterprise#create-provisioner-key"
title: "Enterprise"
heading: "Create provisioner key"
group: "Reference"
order: 1217
url: "/docs/reference/api/enterprise#create-provisioner-key"
anchor: "create-provisioner-key"
terms: ["create","provisioner","creates","organization","external","daemons","authenticate","example","request","curl","post","http","coder","server","8080","organizations","provisionerkeys","accept","application","json","session","token","string","section","tools","ietf","codersdk","createprovisionerkeyresponse","code","samples","apikey","parameters","name","type","required","description","path","true","responses","response"]
hash: "8f88a318a4e0f55d22e0a49057ec73ca562e896611ef9cfd77636c095886930f"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/organizations/{organization}/provisionerkeys \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#create-provisioner-key"},{"kind":"code","literal":"{\n  \"key\": \"string\"\n}","chunkId":"reference/api/enterprise#create-provisioner-key"},{"kind":"code","literal":"POST /api/v2/organizations/{organization}/provisionerkeys","chunkId":"reference/api/enterprise#create-provisioner-key"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#create-provisioner-key"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#create-provisioner-key"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#create-provisioner-key"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/enterprise#create-provisioner-key"},{"kind":"value","literal":"codersdk.CreateProvisionerKeyResponse","chunkId":"reference/api/enterprise#create-provisioner-key"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/enterprise#create-provisioner-key"}]
sources: [{"chunkId":"reference/api/enterprise#create-provisioner-key","url":"/docs/reference/api/enterprise#create-provisioner-key","anchor":"create-provisioner-key"}]
---

Creates a provisioner key for an organization that external provisioner daemons use to authenticate.
