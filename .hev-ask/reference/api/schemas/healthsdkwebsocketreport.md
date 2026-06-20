---
id: "reference/api/schemas#healthsdkwebsocketreport"
title: "Schemas"
heading: "healthsdk.WebsocketReport"
group: "Reference"
order: 1865
url: "/docs/reference/api/schemas#healthsdkwebsocketreport"
anchor: "healthsdkwebsocketreport"
terms: ["healthsdk","websocketreport","diagnostic","health","report","describing","state","websocket","check","body","string","code","dismissed","true","error","healthy","severity","warnings","eunknown","message","warning","properties","name","type","required","restrictions","description","false","integer","boolean","deprecated","left","backward","compatibility","purposes","instead","array","enumerated","values","property"]
hash: "99dc93fe3ae0c1f1ac6bc68ecc2c664085812efd8e606fbecbcb205bbd3ef99d"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"body\": \"string\",\n  \"code\": 0,\n  \"dismissed\": true,\n  \"error\": \"string\",\n  \"healthy\": true,\n  \"severity\": \"ok\",\n  \"warnings\": [\n    {\n      \"code\": \"EUNKNOWN\",\n      \"message\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/schemas#healthsdkwebsocketreport"},{"kind":"code","literal":"body","chunkId":"reference/api/schemas#healthsdkwebsocketreport"},{"kind":"code","literal":"code","chunkId":"reference/api/schemas#healthsdkwebsocketreport"},{"kind":"code","literal":"dismissed","chunkId":"reference/api/schemas#healthsdkwebsocketreport"},{"kind":"code","literal":"error","chunkId":"reference/api/schemas#healthsdkwebsocketreport"},{"kind":"code","literal":"healthy","chunkId":"reference/api/schemas#healthsdkwebsocketreport"},{"kind":"code","literal":"Severity","chunkId":"reference/api/schemas#healthsdkwebsocketreport"},{"kind":"code","literal":"severity","chunkId":"reference/api/schemas#healthsdkwebsocketreport"},{"kind":"code","literal":"warnings","chunkId":"reference/api/schemas#healthsdkwebsocketreport"},{"kind":"code","literal":"ok","chunkId":"reference/api/schemas#healthsdkwebsocketreport"},{"kind":"code","literal":"warning","chunkId":"reference/api/schemas#healthsdkwebsocketreport"},{"kind":"value","literal":"healthsdk.WebsocketReport","chunkId":"reference/api/schemas#healthsdkwebsocketreport"},{"kind":"value","literal":"health.Severity","chunkId":"reference/api/schemas#healthsdkwebsocketreport"},{"kind":"value","literal":"health.Message","chunkId":"reference/api/schemas#healthsdkwebsocketreport"}]
sources: [{"chunkId":"reference/api/schemas#healthsdkwebsocketreport","url":"/docs/reference/api/schemas#healthsdkwebsocketreport","anchor":"healthsdkwebsocketreport"}]
---

Diagnostic health report describing the state of websocket in the health-check SDK.
