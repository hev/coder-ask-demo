---
id: "reference/api/enterprise#get-entitlements"
title: "Enterprise"
heading: "Get entitlements"
group: "Reference"
order: 1232
url: "/docs/reference/api/enterprise#get-entitlements"
anchor: "get-entitlements"
terms: ["entitlements","returns","deployment","current","including","feature","enablement","limits","usage","license","presence","trial","status","warnings","example","request","curl","http","coder","server","8080","accept","application","json","session","token","section","tools","ietf","codersdk","code","samples","apikey","responses","response","errors","string","features","property1","actual"]
hash: "2f73e6ace68e05dd4758c1cd96b8d7e5ac4b6657ec89171b0cc2fca5a9540dd8"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/entitlements \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-entitlements"},{"kind":"code","literal":"GET /api/v2/entitlements","chunkId":"reference/api/enterprise#get-entitlements"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-entitlements"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-entitlements"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-entitlements"},{"kind":"value","literal":"codersdk.Entitlements","chunkId":"reference/api/enterprise#get-entitlements"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-entitlements"}]
sources: [{"chunkId":"reference/api/enterprise#get-entitlements","url":"/docs/reference/api/enterprise#get-entitlements","anchor":"get-entitlements"}]
---

Returns the deployment's current entitlements, including per-feature enablement, limits, usage, license presence, trial status, and warnings.
