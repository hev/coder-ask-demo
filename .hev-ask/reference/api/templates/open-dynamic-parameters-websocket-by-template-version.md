---
id: "reference/api/templates#open-dynamic-parameters-websocket-by-template-version"
title: "Templates"
heading: "Open dynamic parameters WebSocket by template version"
group: "Reference"
order: 1952
url: "/docs/reference/api/templates#open-dynamic-parameters-websocket-by-template-version"
anchor: "open-dynamic-parameters-websocket-by-template-version"
terms: ["open","dynamic","parameters","websocket","template","version","opens","interactively","evaluating","inputs","change","example","request","curl","http","coder","server","8080","templateversions","templateversion","session","token","section","tools","ietf","code","samples","apikey","name","type","required","description","path","string","uuid","true","responses","status","meaning","schema"]
hash: "d4da9213e16d22719bb4c0e7c15755137015f09bc9bad3d4b6ff93248d7053a2"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/templateversions/{templateversion}/dynamic-parameters \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#open-dynamic-parameters-websocket-by-template-version"},{"kind":"code","literal":"GET /api/v2/templateversions/{templateversion}/dynamic-parameters","chunkId":"reference/api/templates#open-dynamic-parameters-websocket-by-template-version"},{"kind":"code","literal":"templateversion","chunkId":"reference/api/templates#open-dynamic-parameters-websocket-by-template-version"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#open-dynamic-parameters-websocket-by-template-version"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#open-dynamic-parameters-websocket-by-template-version"},{"kind":"value","literal":"section-6.2.2","chunkId":"reference/api/templates#open-dynamic-parameters-websocket-by-template-version"},{"kind":"value","literal":"6.2.2","chunkId":"reference/api/templates#open-dynamic-parameters-websocket-by-template-version"}]
sources: [{"chunkId":"reference/api/templates#open-dynamic-parameters-websocket-by-template-version","url":"/docs/reference/api/templates#open-dynamic-parameters-websocket-by-template-version","anchor":"open-dynamic-parameters-websocket-by-template-version"}]
---

Opens a WebSocket for interactively evaluating a template version's dynamic parameters as inputs change.
