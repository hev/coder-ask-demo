---
id: "reference/api/git#delete-external-auth-user-link-by-id"
title: "Git"
heading: "Delete external auth user link by ID"
group: "Reference"
order: 1313
url: "/docs/reference/api/git#delete-external-auth-user-link-by-id"
anchor: "delete-external-auth-user-link-by-id"
terms: ["delete","external","auth","user","link","unlinks","provider","connection","reporting","whether","token","revoked","example","request","curl","http","coder","server","8080","externalauth","accept","application","json","session","revocation","error","string","true","section","tools","ietf","codersdk","deleteexternalauthbyidresponse","code","samples","apikey","parameters","name","type","required"]
hash: "334a45101ab5acbfa7c8c9321ad663f23e0d6ccd251e02702fd0f7d902e373fd"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/external-auth/{externalauth} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/git#delete-external-auth-user-link-by-id"},{"kind":"code","literal":"{\n  \"token_revocation_error\": \"string\",\n  \"token_revoked\": true\n}","chunkId":"reference/api/git#delete-external-auth-user-link-by-id"},{"kind":"code","literal":"DELETE /api/v2/external-auth/{externalauth}","chunkId":"reference/api/git#delete-external-auth-user-link-by-id"},{"kind":"code","literal":"externalauth","chunkId":"reference/api/git#delete-external-auth-user-link-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/git#delete-external-auth-user-link-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/git#delete-external-auth-user-link-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/git#delete-external-auth-user-link-by-id"},{"kind":"value","literal":"codersdk.DeleteExternalAuthByIDResponse","chunkId":"reference/api/git#delete-external-auth-user-link-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/git#delete-external-auth-user-link-by-id"}]
sources: [{"chunkId":"reference/api/git#delete-external-auth-user-link-by-id","url":"/docs/reference/api/git#delete-external-auth-user-link-by-id","anchor":"delete-external-auth-user-link-by-id"}]
---

Unlinks a user's external auth (git provider) connection by provider ID, reporting whether the token was revoked.
