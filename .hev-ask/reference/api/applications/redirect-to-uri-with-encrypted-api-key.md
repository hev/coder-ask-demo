---
id: "reference/api/applications#redirect-to-uri-with-encrypted-api-key"
title: "Applications"
heading: "Redirect to URI with encrypted API key"
group: "Reference"
order: 1162
url: "/docs/reference/api/applications#redirect-to-uri-with-encrypted-api-key"
anchor: "redirect-to-uri-with-encrypted-api-key"
terms: ["redirect","encrypted","documents","endpoint","redirects","given","carrying","application","authentication","flows","example","request","curl","http","coder","server","8080","applications","auth","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","redirecturi","query","string","false","destination","responses","status","meaning"]
hash: "863abd9f2350047bfc22cef9ba2a9f312c05403eaa05015bc34e2b407cd69a49"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/applications/auth-redirect \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/applications#redirect-to-uri-with-encrypted-api-key"},{"kind":"code","literal":"GET /api/v2/applications/auth-redirect","chunkId":"reference/api/applications#redirect-to-uri-with-encrypted-api-key"},{"kind":"code","literal":"redirect_uri","chunkId":"reference/api/applications#redirect-to-uri-with-encrypted-api-key"},{"kind":"value","literal":"section-6","chunkId":"reference/api/applications#redirect-to-uri-with-encrypted-api-key"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/applications#redirect-to-uri-with-encrypted-api-key"},{"kind":"value","literal":"section-6.4.7","chunkId":"reference/api/applications#redirect-to-uri-with-encrypted-api-key"},{"kind":"value","literal":"6.4.7","chunkId":"reference/api/applications#redirect-to-uri-with-encrypted-api-key"}]
sources: [{"chunkId":"reference/api/applications#redirect-to-uri-with-encrypted-api-key","url":"/docs/reference/api/applications#redirect-to-uri-with-encrypted-api-key","anchor":"redirect-to-uri-with-encrypted-api-key"}]
---

Documents the endpoint that redirects to a given URI carrying an encrypted API key, used in application authentication flows.
