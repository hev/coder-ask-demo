---
id: "reference/api/enterprise#update-license-entitlements"
title: "Enterprise"
heading: "Update license entitlements"
group: "Reference"
order: 1283
url: "/docs/reference/api/enterprise#update-license-entitlements"
anchor: "update-license-entitlements"
terms: ["update","license","entitlements","refreshes","deployment","current","licenses","example","request","curl","post","http","coder","server","8080","refresh","accept","application","json","session","token","detail","string","message","validations","field","section","tools","ietf","codersdk","response","code","samples","apikey","responses","status","meaning","description","schema","created"]
hash: "c706fa684974d91424943ffd8313d8e8a7d546e0cc7e09ff3df83373fcc406d4"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/licenses/refresh-entitlements \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#update-license-entitlements"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/enterprise#update-license-entitlements"},{"kind":"code","literal":"POST /api/v2/licenses/refresh-entitlements","chunkId":"reference/api/enterprise#update-license-entitlements"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#update-license-entitlements"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#update-license-entitlements"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/enterprise#update-license-entitlements"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/enterprise#update-license-entitlements"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/enterprise#update-license-entitlements"}]
sources: [{"chunkId":"reference/api/enterprise#update-license-entitlements","url":"/docs/reference/api/enterprise#update-license-entitlements","anchor":"update-license-entitlements"}]
---

Refreshes the deployment's entitlements from its current licenses.
