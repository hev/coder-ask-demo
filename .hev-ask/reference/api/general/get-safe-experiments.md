---
id: "reference/api/general#get-safe-experiments"
title: "General"
heading: "Get safe experiments"
group: "Reference"
order: 1307
url: "/docs/reference/api/general#get-safe-experiments"
anchor: "get-safe-experiments"
terms: ["safe","experiments","returns","list","considered","available","enable","example","request","curl","http","coder","server","8080","accept","application","json","session","token","array","item","section","tools","ietf","codersdk","experiment","code","samples","apikey","responses","response","status","meaning","description","schema","name","type","required","restrictions","false"]
hash: "f102b2b5680ea4fb8580063cbe70746945fc4ab3c8411a289c5a0ed0fb433c8f"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/experiments/available \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/general#get-safe-experiments"},{"kind":"code","literal":"[\n  \"example\"\n]","chunkId":"reference/api/general#get-safe-experiments"},{"kind":"code","literal":"GET /api/v2/experiments/available","chunkId":"reference/api/general#get-safe-experiments"},{"kind":"code","literal":"[array item]","chunkId":"reference/api/general#get-safe-experiments"},{"kind":"value","literal":"section-6","chunkId":"reference/api/general#get-safe-experiments"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/general#get-safe-experiments"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/general#get-safe-experiments"},{"kind":"value","literal":"codersdk.Experiment","chunkId":"reference/api/general#get-safe-experiments"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/general#get-safe-experiments"}]
sources: [{"chunkId":"reference/api/general#get-safe-experiments","url":"/docs/reference/api/general#get-safe-experiments","anchor":"get-safe-experiments"}]
---

Returns the list of experiments considered safe and available to enable.
