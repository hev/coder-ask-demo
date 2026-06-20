---
id: "admin/monitoring/health-check#websocket"
title: "Health Check"
heading: "Websocket"
group: "Administration"
order: 245
url: "/docs/admin/monitoring/health-check#websocket"
anchor: "websocket"
terms: ["websocket","describes","health","check","coder","establishes","itself","access","echoes","message","since","websockets","back","many","long","lived","connections","lists","errors","failing","establish","connection","echo","reverse","proxy","network","troubleshooting","steps","curl","https","company","coderd","upgrade","ping","datatracker","ietf","makes","heavy","between","users"]
hash: "f9c53ddcc346325fc4888ef2c3a13b5c58571b201cf6c89d6f0a36b35bc27c83"
mode: "agent-primary"
facts: [{"kind":"code","literal":"curl -v \"https://coder.company.com\"","chunkId":"admin/monitoring/health-check#websocket"},{"kind":"code","literal":"coderd","chunkId":"admin/monitoring/health-check#websocket"},{"kind":"code","literal":"curl","chunkId":"admin/monitoring/health-check#websocket"},{"kind":"code","literal":"Upgrade: websocket","chunkId":"admin/monitoring/health-check#websocket"},{"kind":"code","literal":"ping","chunkId":"admin/monitoring/health-check#websocket"},{"kind":"value","literal":"datatracker.ietf.org","chunkId":"admin/monitoring/health-check#websocket"},{"kind":"value","literal":"e.g","chunkId":"admin/monitoring/health-check#websocket"}]
sources: [{"chunkId":"admin/monitoring/health-check#websocket","url":"/docs/admin/monitoring/health-check#websocket","anchor":"websocket"}]
---

Describes the websocket health check, where Coder establishes a websocket to itself over the access URL and echoes a message, since websockets back many long-lived connections. Lists errors for failing to establish the connection and failing to echo a message, with reverse-proxy and network troubleshooting steps.
