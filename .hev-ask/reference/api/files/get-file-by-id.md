---
id: "reference/api/files#get-file-by-id"
title: "Files"
heading: "Get file by ID"
group: "Reference"
order: 1299
url: "/docs/reference/api/files#get-file-by-id"
anchor: "get-file-by-id"
terms: ["file","downloads","previously","uploaded","example","request","curl","http","coder","server","8080","files","fileid","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","string","uuid","true","responses","status","meaning","schema","perform","operation","must","authenticated","learn","more"]
hash: "c463fb6d8cea3753c41ebb463894b41b932a15c49e26b7cf38b0d9ad914d5a87"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/files/{fileID} \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/files#get-file-by-id"},{"kind":"code","literal":"GET /api/v2/files/{fileID}","chunkId":"reference/api/files#get-file-by-id"},{"kind":"code","literal":"fileID","chunkId":"reference/api/files#get-file-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/files#get-file-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/files#get-file-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/files#get-file-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/files#get-file-by-id"}]
sources: [{"chunkId":"reference/api/files#get-file-by-id","url":"/docs/reference/api/files#get-file-by-id","anchor":"get-file-by-id"}]
---

Downloads a previously uploaded file by its ID.
