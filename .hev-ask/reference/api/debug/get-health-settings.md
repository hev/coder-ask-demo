---
id: "reference/api/debug#get-health-settings"
title: "Debug"
heading: "Get health settings"
group: "Reference"
order: 1210
url: "/docs/reference/api/debug#get-health-settings"
anchor: "get-health-settings"
terms: ["health","settings","returns","current","check","deployment","including","dismissed","checks","example","request","curl","http","coder","server","8080","debug","accept","application","json","session","token","healthchecks","derp","section","tools","ietf","healthsdk","healthsettings","code","samples","apikey","responses","response","dismissedhealthchecks","status","meaning","description","schema","perform"]
hash: "768812ca9ddc56316b994436a0c1c28e7b68312c12eef52b380330cd7505fd7f"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/debug/health/settings \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/debug#get-health-settings"},{"kind":"code","literal":"{\n  \"dismissed_healthchecks\": [\n    \"DERP\"\n  ]\n}","chunkId":"reference/api/debug#get-health-settings"},{"kind":"code","literal":"GET /api/v2/debug/health/settings","chunkId":"reference/api/debug#get-health-settings"},{"kind":"value","literal":"section-6","chunkId":"reference/api/debug#get-health-settings"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/debug#get-health-settings"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/debug#get-health-settings"},{"kind":"value","literal":"healthsdk.HealthSettings","chunkId":"reference/api/debug#get-health-settings"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/debug#get-health-settings"}]
sources: [{"chunkId":"reference/api/debug#get-health-settings","url":"/docs/reference/api/debug#get-health-settings","anchor":"get-health-settings"}]
---

Returns the current health-check settings for the deployment, including any dismissed checks.
