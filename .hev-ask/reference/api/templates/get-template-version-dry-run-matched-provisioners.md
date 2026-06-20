---
id: "reference/api/templates#get-template-version-dry-run-matched-provisioners"
title: "Templates"
heading: "Get template version dry-run matched provisioners"
group: "Reference"
order: 1946
url: "/docs/reference/api/templates#get-template-version-dry-run-matched-provisioners"
anchor: "get-template-version-dry-run-matched-provisioners"
terms: ["template","version","matched","provisioners","returns","example","request","curl","http","coder","server","8080","templateversions","templateversion","jobid","accept","application","json","session","token","available","count","most","recently","seen","2019","24t14","section","tools","ietf","codersdk","matchedprovisioners","code","samples","apikey","parameters","name","type","required","description"]
hash: "0d12dee2624ba659052be1401e684917aaf26ce2dc28afb078f6e14a91c364a5"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/templateversions/{templateversion}/dry-run/{jobID}/matched-provisioners \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#get-template-version-dry-run-matched-provisioners"},{"kind":"code","literal":"{\n  \"available\": 0,\n  \"count\": 0,\n  \"most_recently_seen\": \"2019-08-24T14:15:22Z\"\n}","chunkId":"reference/api/templates#get-template-version-dry-run-matched-provisioners"},{"kind":"code","literal":"GET /api/v2/templateversions/{templateversion}/dry-run/{jobID}/matched-provisioners","chunkId":"reference/api/templates#get-template-version-dry-run-matched-provisioners"},{"kind":"code","literal":"templateversion","chunkId":"reference/api/templates#get-template-version-dry-run-matched-provisioners"},{"kind":"code","literal":"jobID","chunkId":"reference/api/templates#get-template-version-dry-run-matched-provisioners"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#get-template-version-dry-run-matched-provisioners"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#get-template-version-dry-run-matched-provisioners"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#get-template-version-dry-run-matched-provisioners"},{"kind":"value","literal":"codersdk.MatchedProvisioners","chunkId":"reference/api/templates#get-template-version-dry-run-matched-provisioners"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#get-template-version-dry-run-matched-provisioners"}]
sources: [{"chunkId":"reference/api/templates#get-template-version-dry-run-matched-provisioners","url":"/docs/reference/api/templates#get-template-version-dry-run-matched-provisioners","anchor":"get-template-version-dry-run-matched-provisioners"}]
---

Returns the provisioners matched to a template version dry-run job.
