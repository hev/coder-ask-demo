---
id: "reference/api/general#get-enabled-experiments"
title: "General"
heading: "Get enabled experiments"
group: "Reference"
order: 1306
url: "/docs/reference/api/general#get-enabled-experiments"
anchor: "get-enabled-experiments"
terms: ["enabled","experiments","returns","list","experimental","features","currently","deployment","example","request","curl","http","coder","server","8080","accept","application","json","session","token","array","item","section","tools","ietf","codersdk","experiment","code","samples","apikey","responses","response","status","meaning","description","schema","name","type","required","restrictions"]
hash: "b1d997a07498c13e0a6f0a5c9ac3035d1ded3e9d948031341a463eb8c271439d"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/experiments \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/general#get-enabled-experiments"},{"kind":"code","literal":"[\n  \"example\"\n]","chunkId":"reference/api/general#get-enabled-experiments"},{"kind":"code","literal":"GET /api/v2/experiments","chunkId":"reference/api/general#get-enabled-experiments"},{"kind":"code","literal":"[array item]","chunkId":"reference/api/general#get-enabled-experiments"},{"kind":"value","literal":"section-6","chunkId":"reference/api/general#get-enabled-experiments"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/general#get-enabled-experiments"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/general#get-enabled-experiments"},{"kind":"value","literal":"codersdk.Experiment","chunkId":"reference/api/general#get-enabled-experiments"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/general#get-enabled-experiments"}]
sources: [{"chunkId":"reference/api/general#get-enabled-experiments","url":"/docs/reference/api/general#get-enabled-experiments","anchor":"get-enabled-experiments"}]
---

Returns the list of experimental features currently enabled on the deployment.
