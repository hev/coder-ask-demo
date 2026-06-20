---
id: "reference/api/git#get-external-auth-by-id"
title: "Git"
heading: "Get external auth by ID"
group: "Reference"
order: 1314
url: "/docs/reference/api/git#get-external-auth-by-id"
anchor: "get-external-auth-by-id"
terms: ["external","auth","returns","status","provider","including","whether","user","authenticated","installations","example","request","curl","http","coder","server","8080","externalauth","accept","application","json","session","token","section","tools","ietf","codersdk","code","samples","apikey","parameters","name","type","required","description","path","string","true","responses","response"]
hash: "c8f1c76de78fcef8bf623cc17e865140f51ed5808c10b65614357b09513bb0cc"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/external-auth/{externalauth} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/git#get-external-auth-by-id"},{"kind":"code","literal":"GET /api/v2/external-auth/{externalauth}","chunkId":"reference/api/git#get-external-auth-by-id"},{"kind":"code","literal":"externalauth","chunkId":"reference/api/git#get-external-auth-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/git#get-external-auth-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/git#get-external-auth-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/git#get-external-auth-by-id"},{"kind":"value","literal":"codersdk.ExternalAuth","chunkId":"reference/api/git#get-external-auth-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/git#get-external-auth-by-id"}]
sources: [{"chunkId":"reference/api/git#get-external-auth-by-id","url":"/docs/reference/api/git#get-external-auth-by-id","anchor":"get-external-auth-by-id"}]
---

Returns external auth status for a git provider, including whether the user is authenticated and any app installations.
