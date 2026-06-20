---
id: "reference/api/general#report-csp-violations"
title: "General"
heading: "Report CSP violations"
group: "Reference"
order: 1309
url: "/docs/reference/api/general#report-csp-violations"
anchor: "report-csp-violations"
terms: ["report","violations","accepts","browser","content","security","policy","violation","reports","logging","example","request","curl","post","http","coder","server","8080","type","application","json","session","token","body","section","coderd","cspviolation","tools","ietf","code","samples","apikey","parameter","parameters","name","required","description","true","responses","status"]
hash: "935fbe8d065b20690b63578eb6f238f06e252b3273aa1a973c4862115ecfc52e"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/csp/reports \\\n  -H 'Content-Type: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/general#report-csp-violations"},{"kind":"code","literal":"{\n  \"csp-report\": {}\n}","chunkId":"reference/api/general#report-csp-violations"},{"kind":"code","literal":"POST /api/v2/csp/reports","chunkId":"reference/api/general#report-csp-violations"},{"kind":"code","literal":"body","chunkId":"reference/api/general#report-csp-violations"},{"kind":"value","literal":"section-6","chunkId":"reference/api/general#report-csp-violations"},{"kind":"value","literal":"coderd.cspViolation","chunkId":"reference/api/general#report-csp-violations"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/general#report-csp-violations"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/general#report-csp-violations"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/general#report-csp-violations"}]
sources: [{"chunkId":"reference/api/general#report-csp-violations","url":"/docs/reference/api/general#report-csp-violations","anchor":"report-csp-violations"}]
---

Accepts browser Content Security Policy violation reports for logging.
