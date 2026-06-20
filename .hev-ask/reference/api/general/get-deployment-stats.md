---
id: "reference/api/general#get-deployment-stats"
title: "General"
heading: "Get deployment stats"
group: "Reference"
order: 1305
url: "/docs/reference/api/general#get-deployment-stats"
anchor: "get-deployment-stats"
terms: ["deployment","stats","returns","aggregate","statistics","including","session","counts","client","workspace","state","latency","network","byte","totals","example","request","curl","http","coder","server","8080","accept","application","json","token","section","tools","ietf","codersdk","deploymentstats","code","samples","apikey","responses","response","aggregatedfrom","2019","24t14","collectedat"]
hash: "8689b555ba572e2aa8e9728632bdfd5f808797821670cff842b988111de811f6"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/deployment/stats \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/general#get-deployment-stats"},{"kind":"code","literal":"GET /api/v2/deployment/stats","chunkId":"reference/api/general#get-deployment-stats"},{"kind":"value","literal":"section-6","chunkId":"reference/api/general#get-deployment-stats"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/general#get-deployment-stats"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/general#get-deployment-stats"},{"kind":"value","literal":"codersdk.DeploymentStats","chunkId":"reference/api/general#get-deployment-stats"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/general#get-deployment-stats"}]
sources: [{"chunkId":"reference/api/general#get-deployment-stats","url":"/docs/reference/api/general#get-deployment-stats","anchor":"get-deployment-stats"}]
---

Returns aggregate deployment statistics including session counts by client and workspace state, latency, and network byte totals.
