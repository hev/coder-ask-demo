---
id: "reference/api/enterprise#get-connection-logs"
title: "Enterprise"
heading: "Get connection logs"
group: "Reference"
order: 1231
url: "/docs/reference/api/enterprise#get-connection-logs"
anchor: "get-connection-logs"
terms: ["connection","logs","returns","paginated","searchable","workspace","connections","including","agent","user","disconnect","details","example","request","curl","http","coder","server","8080","connectionlog","limit","accept","application","json","session","token","offset","section","tools","ietf","codersdk","connectionlogresponse","code","samples","apikey","parameters","name","type","required","description"]
hash: "2dea67c9bb1a357d3602d78c919102ad1e93947c3753748fb325dd5098dac2fc"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/connectionlog?limit=0 \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-connection-logs"},{"kind":"code","literal":"GET /api/v2/connectionlog","chunkId":"reference/api/enterprise#get-connection-logs"},{"kind":"code","literal":"limit","chunkId":"reference/api/enterprise#get-connection-logs"},{"kind":"code","literal":"offset","chunkId":"reference/api/enterprise#get-connection-logs"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-connection-logs"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-connection-logs"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-connection-logs"},{"kind":"value","literal":"codersdk.ConnectionLogResponse","chunkId":"reference/api/enterprise#get-connection-logs"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-connection-logs"}]
sources: [{"chunkId":"reference/api/enterprise#get-connection-logs","url":"/docs/reference/api/enterprise#get-connection-logs","anchor":"get-connection-logs"}]
---

Returns a paginated, searchable log of workspace connections (SSH and web), including agent, user, IP, and disconnect details.
