---
id: "reference/api/templates#cancel-template-version-dry-run-by-job-id"
title: "Templates"
heading: "Cancel template version dry-run by job ID"
group: "Reference"
order: 1924
url: "/docs/reference/api/templates#cancel-template-version-dry-run-by-job-id"
anchor: "cancel-template-version-dry-run-by-job-id"
terms: ["cancel","template","version","cancels","running","identified","example","request","curl","patch","http","coder","server","8080","templateversions","templateversion","jobid","accept","application","json","session","token","detail","string","message","validations","field","section","tools","ietf","codersdk","response","code","samples","apikey","parameters","name","type","required","description"]
hash: "8102d8a9f85516347198c56db11564db9ee3227434e2df414356b41cec38f835"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/templateversions/{templateversion}/dry-run/{jobID}/cancel \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#cancel-template-version-dry-run-by-job-id"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/templates#cancel-template-version-dry-run-by-job-id"},{"kind":"code","literal":"PATCH /api/v2/templateversions/{templateversion}/dry-run/{jobID}/cancel","chunkId":"reference/api/templates#cancel-template-version-dry-run-by-job-id"},{"kind":"code","literal":"jobID","chunkId":"reference/api/templates#cancel-template-version-dry-run-by-job-id"},{"kind":"code","literal":"templateversion","chunkId":"reference/api/templates#cancel-template-version-dry-run-by-job-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#cancel-template-version-dry-run-by-job-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#cancel-template-version-dry-run-by-job-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#cancel-template-version-dry-run-by-job-id"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/templates#cancel-template-version-dry-run-by-job-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#cancel-template-version-dry-run-by-job-id"}]
sources: [{"chunkId":"reference/api/templates#cancel-template-version-dry-run-by-job-id","url":"/docs/reference/api/templates#cancel-template-version-dry-run-by-job-id","anchor":"cancel-template-version-dry-run-by-job-id"}]
---

Cancels a running dry-run job for a template version, identified by job ID.
