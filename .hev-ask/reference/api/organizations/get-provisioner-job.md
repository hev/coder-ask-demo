---
id: "reference/api/organizations#get-provisioner-job"
title: "Organizations"
heading: "Get provisioner job"
group: "Reference"
order: 1357
url: "/docs/reference/api/organizations#get-provisioner-job"
anchor: "get-provisioner-job"
terms: ["provisioner","fetches","single","organization","including","status","error","queue","position","inputs","metadata","example","request","curl","http","coder","server","8080","organizations","provisionerjobs","accept","application","json","session","token","section","tools","ietf","codersdk","provisionerjob","code","samples","apikey","parameters","name","type","required","description","path","string"]
hash: "5495c3917537eb35ccab25abc11af6b85c8f70b8f5124c1d98c334530569d19d"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/organizations/{organization}/provisionerjobs/{job} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/organizations#get-provisioner-job"},{"kind":"code","literal":"GET /api/v2/organizations/{organization}/provisionerjobs/{job}","chunkId":"reference/api/organizations#get-provisioner-job"},{"kind":"code","literal":"organization","chunkId":"reference/api/organizations#get-provisioner-job"},{"kind":"code","literal":"job","chunkId":"reference/api/organizations#get-provisioner-job"},{"kind":"value","literal":"section-6","chunkId":"reference/api/organizations#get-provisioner-job"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/organizations#get-provisioner-job"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/organizations#get-provisioner-job"},{"kind":"value","literal":"codersdk.ProvisionerJob","chunkId":"reference/api/organizations#get-provisioner-job"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/organizations#get-provisioner-job"}]
sources: [{"chunkId":"reference/api/organizations#get-provisioner-job","url":"/docs/reference/api/organizations#get-provisioner-job","anchor":"get-provisioner-job"}]
---

Fetches a single provisioner job in an organization, including its status, error, queue position, inputs, and metadata.
