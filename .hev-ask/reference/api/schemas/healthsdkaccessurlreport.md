---
id: "reference/api/schemas#healthsdkaccessurlreport"
title: "Schemas"
heading: "healthsdk.AccessURLReport"
group: "Reference"
order: 1853
url: "/docs/reference/api/schemas#healthsdkaccessurlreport"
anchor: "healthsdkaccessurlreport"
terms: ["healthsdk","accessurlreport","diagnostic","health","report","describing","state","access","check","string","dismissed","true","error","healthy","healthz","response","reachable","severity","status","code","warnings","eunknown","message","warning","accessurl","healthzresponse","statuscode","properties","name","type","required","restrictions","description","false","boolean","deprecated","left","backward","compatibility","purposes"]
hash: "27d2027f539b58458592818ca1ca3b4b879b37993a7af3a50596c345c374d16f"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"access_url\": \"string\",\n  \"dismissed\": true,\n  \"error\": \"string\",\n  \"healthy\": true,\n  \"healthz_response\": \"string\",\n  \"reachable\": true,\n  \"severity\": \"ok\",\n  \"status_code\": 0,\n  \"warnings\": [\n    {\n      \"code\": \"EUNKNOWN\",\n      \"message\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/schemas#healthsdkaccessurlreport"},{"kind":"code","literal":"access_url","chunkId":"reference/api/schemas#healthsdkaccessurlreport"},{"kind":"code","literal":"dismissed","chunkId":"reference/api/schemas#healthsdkaccessurlreport"},{"kind":"code","literal":"error","chunkId":"reference/api/schemas#healthsdkaccessurlreport"},{"kind":"code","literal":"healthy","chunkId":"reference/api/schemas#healthsdkaccessurlreport"},{"kind":"code","literal":"Severity","chunkId":"reference/api/schemas#healthsdkaccessurlreport"},{"kind":"code","literal":"healthz_response","chunkId":"reference/api/schemas#healthsdkaccessurlreport"},{"kind":"code","literal":"reachable","chunkId":"reference/api/schemas#healthsdkaccessurlreport"},{"kind":"code","literal":"severity","chunkId":"reference/api/schemas#healthsdkaccessurlreport"},{"kind":"code","literal":"status_code","chunkId":"reference/api/schemas#healthsdkaccessurlreport"},{"kind":"code","literal":"warnings","chunkId":"reference/api/schemas#healthsdkaccessurlreport"},{"kind":"code","literal":"ok","chunkId":"reference/api/schemas#healthsdkaccessurlreport"},{"kind":"code","literal":"warning","chunkId":"reference/api/schemas#healthsdkaccessurlreport"},{"kind":"value","literal":"healthsdk.AccessURLReport","chunkId":"reference/api/schemas#healthsdkaccessurlreport"},{"kind":"value","literal":"health.Severity","chunkId":"reference/api/schemas#healthsdkaccessurlreport"},{"kind":"value","literal":"health.Message","chunkId":"reference/api/schemas#healthsdkaccessurlreport"}]
sources: [{"chunkId":"reference/api/schemas#healthsdkaccessurlreport","url":"/docs/reference/api/schemas#healthsdkaccessurlreport","anchor":"healthsdkaccessurlreport"}]
---

Diagnostic health report describing the state of access URL in the health-check SDK.
