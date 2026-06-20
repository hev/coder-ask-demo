---
id: "reference/api/templates#get-template-version-dry-run-by-job-id"
title: "Templates"
heading: "Get template version dry-run by job ID"
group: "Reference"
order: 1944
url: "/docs/reference/api/templates#get-template-version-dry-run-by-job-id"
anchor: "get-template-version-dry-run-by-job-id"
terms: ["template","version","returns","status","identified","example","request","curl","http","coder","server","8080","templateversions","templateversion","jobid","accept","application","json","session","token","section","tools","ietf","codersdk","provisionerjob","code","samples","apikey","parameters","name","type","required","description","path","string","uuid","true","responses","response","availableworkers"]
hash: "00d307b3ee162b96ba304e845c39b326ea831f631fa725aa7bc09511b1c76bf4"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/templateversions/{templateversion}/dry-run/{jobID} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#get-template-version-dry-run-by-job-id"},{"kind":"code","literal":"GET /api/v2/templateversions/{templateversion}/dry-run/{jobID}","chunkId":"reference/api/templates#get-template-version-dry-run-by-job-id"},{"kind":"code","literal":"templateversion","chunkId":"reference/api/templates#get-template-version-dry-run-by-job-id"},{"kind":"code","literal":"jobID","chunkId":"reference/api/templates#get-template-version-dry-run-by-job-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#get-template-version-dry-run-by-job-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#get-template-version-dry-run-by-job-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#get-template-version-dry-run-by-job-id"},{"kind":"value","literal":"codersdk.ProvisionerJob","chunkId":"reference/api/templates#get-template-version-dry-run-by-job-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#get-template-version-dry-run-by-job-id"}]
sources: [{"chunkId":"reference/api/templates#get-template-version-dry-run-by-job-id","url":"/docs/reference/api/templates#get-template-version-dry-run-by-job-id","anchor":"get-template-version-dry-run-by-job-id"}]
---

Returns the status of a template version dry-run, identified by job ID.
