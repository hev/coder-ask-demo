---
id: "reference/api/debug#debug-info-deployment-health"
title: "Debug"
heading: "Debug Info Deployment Health"
group: "Reference"
order: 1207
url: "/docs/reference/api/debug#debug-info-deployment-health"
anchor: "debug-info-deployment-health"
terms: ["debug","info","deployment","health","returns","aggregated","information","reporting","status","subsystems","example","request","curl","http","coder","server","8080","accept","application","json","session","token","force","section","tools","ietf","healthsdk","healthcheckreport","code","samples","apikey","parameters","name","type","required","description","query","boolean","false","healthcheck"]
hash: "a7e815b4d857c1ad47ffceab6b924929da61f42733ba54837b1baef75515a150"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/debug/health \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/debug#debug-info-deployment-health"},{"kind":"code","literal":"GET /api/v2/debug/health","chunkId":"reference/api/debug#debug-info-deployment-health"},{"kind":"code","literal":"force","chunkId":"reference/api/debug#debug-info-deployment-health"},{"kind":"value","literal":"section-6","chunkId":"reference/api/debug#debug-info-deployment-health"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/debug#debug-info-deployment-health"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/debug#debug-info-deployment-health"},{"kind":"value","literal":"healthsdk.HealthcheckReport","chunkId":"reference/api/debug#debug-info-deployment-health"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/debug#debug-info-deployment-health"}]
sources: [{"chunkId":"reference/api/debug#debug-info-deployment-health","url":"/docs/reference/api/debug#debug-info-deployment-health","anchor":"debug-info-deployment-health"}]
---

Returns aggregated deployment health information, reporting the status of the deployment's subsystems.
