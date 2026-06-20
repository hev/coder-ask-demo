---
id: "reference/api/prebuilds#get-prebuilds-settings"
title: "Prebuilds"
heading: "Get prebuilds settings"
group: "Reference"
order: 1365
url: "/docs/reference/api/prebuilds#get-prebuilds-settings"
anchor: "get-prebuilds-settings"
terms: ["prebuilds","settings","returns","notably","whether","prebuild","reconciliation","paused","example","request","curl","http","coder","server","8080","accept","application","json","session","token","true","section","tools","ietf","codersdk","prebuildssettings","code","samples","apikey","responses","response","reconciliationpaused","status","meaning","description","schema","perform","operation","must","authenticated"]
hash: "57388d50b740fb2152e3b9fe77102e743d373aa3850a2eb4f1282d4979239595"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/prebuilds/settings \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/prebuilds#get-prebuilds-settings"},{"kind":"code","literal":"{\n  \"reconciliation_paused\": true\n}","chunkId":"reference/api/prebuilds#get-prebuilds-settings"},{"kind":"code","literal":"GET /api/v2/prebuilds/settings","chunkId":"reference/api/prebuilds#get-prebuilds-settings"},{"kind":"value","literal":"section-6","chunkId":"reference/api/prebuilds#get-prebuilds-settings"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/prebuilds#get-prebuilds-settings"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/prebuilds#get-prebuilds-settings"},{"kind":"value","literal":"codersdk.PrebuildsSettings","chunkId":"reference/api/prebuilds#get-prebuilds-settings"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/prebuilds#get-prebuilds-settings"}]
sources: [{"chunkId":"reference/api/prebuilds#get-prebuilds-settings","url":"/docs/reference/api/prebuilds#get-prebuilds-settings","anchor":"get-prebuilds-settings"}]
---

Returns the prebuilds settings, notably whether prebuild reconciliation is paused.
