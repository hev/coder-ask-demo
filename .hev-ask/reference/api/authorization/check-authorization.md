---
id: "reference/api/authorization#check-authorization"
title: "Authorization"
heading: "Check authorization"
group: "Reference"
order: 1168
url: "/docs/reference/api/authorization#check-authorization"
anchor: "check-authorization"
terms: ["check","authorization","documents","endpoint","checks","whether","caller","permitted","perform","named","actions","against","specified","objects","returning","boolean","example","request","curl","post","http","coder","server","8080","authcheck","content","type","application","json","accept","session","token","property1","true","property2","body","section","codersdk","authorizationrequest","tools"]
hash: "e0af2b39666cf27810ad72563dab9a57abddb9db442f87d2c2c3113aa7582658"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/authcheck \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/authorization#check-authorization"},{"kind":"code","literal":"{\n  \"property1\": true,\n  \"property2\": true\n}","chunkId":"reference/api/authorization#check-authorization"},{"kind":"code","literal":"POST /api/v2/authcheck","chunkId":"reference/api/authorization#check-authorization"},{"kind":"code","literal":"body","chunkId":"reference/api/authorization#check-authorization"},{"kind":"value","literal":"section-6","chunkId":"reference/api/authorization#check-authorization"},{"kind":"value","literal":"codersdk.AuthorizationRequest","chunkId":"reference/api/authorization#check-authorization"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/authorization#check-authorization"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/authorization#check-authorization"},{"kind":"value","literal":"codersdk.AuthorizationResponse","chunkId":"reference/api/authorization#check-authorization"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/authorization#check-authorization"}]
sources: [{"chunkId":"reference/api/authorization#check-authorization","url":"/docs/reference/api/authorization#check-authorization","anchor":"check-authorization"}]
---

Documents the endpoint that checks whether the caller is permitted to perform a set of named actions against specified objects, returning a boolean per check.
