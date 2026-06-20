---
id: "reference/api/schemas#healthsdkdatabasereport"
title: "Schemas"
heading: "healthsdk.DatabaseReport"
group: "Reference"
order: 1854
url: "/docs/reference/api/schemas#healthsdkdatabasereport"
anchor: "healthsdkdatabasereport"
terms: ["healthsdk","databasereport","diagnostic","health","report","describing","state","database","check","dismissed","true","error","string","healthy","latency","reachable","severity","threshold","warnings","code","eunknown","message","warning","latencyms","thresholdms","properties","name","type","required","restrictions","description","boolean","false","deprecated","left","backward","compatibility","purposes","instead","integer"]
hash: "53dd5af7d086bfc7a39e45458c8d77d6c13386d1b7d44652aa07a26f76d90027"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"dismissed\": true,\n  \"error\": \"string\",\n  \"healthy\": true,\n  \"latency\": \"string\",\n  \"latency_ms\": 0,\n  \"reachable\": true,\n  \"severity\": \"ok\",\n  \"threshold_ms\": 0,\n  \"warnings\": [\n    {\n      \"code\": \"EUNKNOWN\",\n      \"message\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/schemas#healthsdkdatabasereport"},{"kind":"code","literal":"dismissed","chunkId":"reference/api/schemas#healthsdkdatabasereport"},{"kind":"code","literal":"error","chunkId":"reference/api/schemas#healthsdkdatabasereport"},{"kind":"code","literal":"healthy","chunkId":"reference/api/schemas#healthsdkdatabasereport"},{"kind":"code","literal":"Severity","chunkId":"reference/api/schemas#healthsdkdatabasereport"},{"kind":"code","literal":"latency","chunkId":"reference/api/schemas#healthsdkdatabasereport"},{"kind":"code","literal":"latency_ms","chunkId":"reference/api/schemas#healthsdkdatabasereport"},{"kind":"code","literal":"reachable","chunkId":"reference/api/schemas#healthsdkdatabasereport"},{"kind":"code","literal":"severity","chunkId":"reference/api/schemas#healthsdkdatabasereport"},{"kind":"code","literal":"threshold_ms","chunkId":"reference/api/schemas#healthsdkdatabasereport"},{"kind":"code","literal":"warnings","chunkId":"reference/api/schemas#healthsdkdatabasereport"},{"kind":"code","literal":"ok","chunkId":"reference/api/schemas#healthsdkdatabasereport"},{"kind":"code","literal":"warning","chunkId":"reference/api/schemas#healthsdkdatabasereport"},{"kind":"value","literal":"healthsdk.DatabaseReport","chunkId":"reference/api/schemas#healthsdkdatabasereport"},{"kind":"value","literal":"health.Severity","chunkId":"reference/api/schemas#healthsdkdatabasereport"},{"kind":"value","literal":"health.Message","chunkId":"reference/api/schemas#healthsdkdatabasereport"}]
sources: [{"chunkId":"reference/api/schemas#healthsdkdatabasereport","url":"/docs/reference/api/schemas#healthsdkdatabasereport","anchor":"healthsdkdatabasereport"}]
---

Diagnostic health report describing the state of database in the health-check SDK.
