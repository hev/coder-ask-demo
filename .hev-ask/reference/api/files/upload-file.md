---
id: "reference/api/files#upload-file"
title: "Files"
heading: "Upload file"
group: "Reference"
order: 1300
url: "/docs/reference/api/files#upload-file"
anchor: "upload-file"
terms: ["upload","file","uploads","archive","template","source","returning","hash","reusing","existing","duplicate","example","request","curl","post","http","coder","server","8080","files","accept","application","json","content","type","session","token","string","19686d84","b10d","4f90","b18e","84fd3fa038fd","body","section","tools","ietf","codersdk","uploadresponse","code"]
hash: "e24e1540b4b700eb54ba47ba693b4e563354279bd343a8b6603422597330b9c5"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/files \\\n  -H 'Accept: application/json' \\\n  -H 'Content-Type: application/x-tar' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/files#upload-file"},{"kind":"code","literal":"file: string","chunkId":"reference/api/files#upload-file"},{"kind":"code","literal":"{\n  \"hash\": \"19686d84-b10d-4f90-b18e-84fd3fa038fd\"\n}","chunkId":"reference/api/files#upload-file"},{"kind":"code","literal":"POST /api/v2/files","chunkId":"reference/api/files#upload-file"},{"kind":"code","literal":"Content-Type","chunkId":"reference/api/files#upload-file"},{"kind":"code","literal":"application/x-tar","chunkId":"reference/api/files#upload-file"},{"kind":"code","literal":"application/zip","chunkId":"reference/api/files#upload-file"},{"kind":"code","literal":"body","chunkId":"reference/api/files#upload-file"},{"kind":"code","literal":"» file","chunkId":"reference/api/files#upload-file"},{"kind":"value","literal":"section-6","chunkId":"reference/api/files#upload-file"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/files#upload-file"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/files#upload-file"},{"kind":"value","literal":"codersdk.UploadResponse","chunkId":"reference/api/files#upload-file"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/files#upload-file"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/files#upload-file"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/files#upload-file"}]
sources: [{"chunkId":"reference/api/files#upload-file","url":"/docs/reference/api/files#upload-file","anchor":"upload-file"}]
---

Uploads a tar or zip archive (used for template source), returning the file hash and reusing an existing file when the upload is a duplicate.
