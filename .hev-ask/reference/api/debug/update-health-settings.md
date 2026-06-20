---
id: "reference/api/debug#update-health-settings"
title: "Debug"
heading: "Update health settings"
group: "Reference"
order: 1211
url: "/docs/reference/api/debug#update-health-settings"
anchor: "update-health-settings"
terms: ["update","health","settings","updates","deployment","check","such","dismissing","specific","checks","example","request","curl","http","coder","server","8080","debug","content","type","application","json","accept","session","token","dismissed","healthchecks","derp","body","section","healthsdk","updatehealthsettings","tools","ietf","code","samples","apikey","parameter","dismissedhealthchecks","parameters"]
hash: "f29399d1a3800fffaadbf544986e9f3071e74da301f4f43e157a958cf46374ad"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/debug/health/settings \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/debug#update-health-settings"},{"kind":"code","literal":"{\n  \"dismissed_healthchecks\": [\n    \"DERP\"\n  ]\n}","chunkId":"reference/api/debug#update-health-settings"},{"kind":"code","literal":"PUT /api/v2/debug/health/settings","chunkId":"reference/api/debug#update-health-settings"},{"kind":"code","literal":"body","chunkId":"reference/api/debug#update-health-settings"},{"kind":"value","literal":"section-6","chunkId":"reference/api/debug#update-health-settings"},{"kind":"value","literal":"healthsdk.UpdateHealthSettings","chunkId":"reference/api/debug#update-health-settings"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/debug#update-health-settings"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/debug#update-health-settings"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/debug#update-health-settings"}]
sources: [{"chunkId":"reference/api/debug#update-health-settings","url":"/docs/reference/api/debug#update-health-settings","anchor":"update-health-settings"}]
---

Updates the deployment's health-check settings, such as dismissing specific health checks.
