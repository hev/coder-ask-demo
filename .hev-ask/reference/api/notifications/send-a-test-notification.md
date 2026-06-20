---
id: "reference/api/notifications#send-a-test-notification"
title: "Notifications"
heading: "Send a test notification"
group: "Reference"
order: 1347
url: "/docs/reference/api/notifications#send-a-test-notification"
anchor: "send-a-test-notification"
terms: ["send","test","notification","sends","verify","delivery","configuration","example","request","curl","post","http","coder","server","8080","notifications","session","token","section","tools","ietf","code","samples","apikey","responses","status","meaning","description","schema","perform","operation","must","authenticated","learn","more"]
hash: "d9b2739e712b39e74b92ba32e094979f0726a5e5c73a305a7a93210538a74e45"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/notifications/test \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/notifications#send-a-test-notification"},{"kind":"code","literal":"POST /api/v2/notifications/test","chunkId":"reference/api/notifications#send-a-test-notification"},{"kind":"value","literal":"section-6","chunkId":"reference/api/notifications#send-a-test-notification"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/notifications#send-a-test-notification"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/notifications#send-a-test-notification"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/notifications#send-a-test-notification"}]
sources: [{"chunkId":"reference/api/notifications#send-a-test-notification","url":"/docs/reference/api/notifications#send-a-test-notification","anchor":"send-a-test-notification"}]
---

Sends a test notification to verify notification delivery configuration.
