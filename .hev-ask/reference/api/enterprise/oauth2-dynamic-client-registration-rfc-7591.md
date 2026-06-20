---
id: "reference/api/enterprise#oauth2-dynamic-client-registration-rfc-7591"
title: "Enterprise"
heading: "OAuth2 dynamic client registration (RFC 7591)"
group: "Reference"
order: 1267
url: "/docs/reference/api/enterprise#oauth2-dynamic-client-registration-rfc-7591"
anchor: "oauth2-dynamic-client-registration-rfc-7591"
terms: ["oauth2","dynamic","client","registration","7591","registers","dynamically","returning","issued","secret","example","request","curl","post","http","coder","server","8080","register","content","type","application","json","accept","body","section","codersdk","oauth2clientregistrationrequest","tools","ietf","oauth2clientregistrationresponse","code","samples","parameter","clientname","string","clienturi","contacts","granttypes","authorizationcode"]
hash: "5206532a84d8a3aaaebc579592dd0848c6da37c87e4bd3a4329352cf46280019"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/oauth2/register \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json'","chunkId":"reference/api/enterprise#oauth2-dynamic-client-registration-rfc-7591"},{"kind":"code","literal":"POST /oauth2/register","chunkId":"reference/api/enterprise#oauth2-dynamic-client-registration-rfc-7591"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#oauth2-dynamic-client-registration-rfc-7591"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#oauth2-dynamic-client-registration-rfc-7591"},{"kind":"value","literal":"codersdk.OAuth2ClientRegistrationRequest","chunkId":"reference/api/enterprise#oauth2-dynamic-client-registration-rfc-7591"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#oauth2-dynamic-client-registration-rfc-7591"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/enterprise#oauth2-dynamic-client-registration-rfc-7591"},{"kind":"value","literal":"codersdk.OAuth2ClientRegistrationResponse","chunkId":"reference/api/enterprise#oauth2-dynamic-client-registration-rfc-7591"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/enterprise#oauth2-dynamic-client-registration-rfc-7591"}]
sources: [{"chunkId":"reference/api/enterprise#oauth2-dynamic-client-registration-rfc-7591","url":"/docs/reference/api/enterprise#oauth2-dynamic-client-registration-rfc-7591","anchor":"oauth2-dynamic-client-registration-rfc-7591"}]
---

Registers a new OAuth2 client dynamically per RFC 7591, returning the issued client ID and secret.
