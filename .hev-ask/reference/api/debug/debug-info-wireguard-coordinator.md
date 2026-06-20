---
id: "reference/api/debug#debug-info-wireguard-coordinator"
title: "Debug"
heading: "Debug Info Wireguard Coordinator"
group: "Reference"
order: 1209
url: "/docs/reference/api/debug#debug-info-wireguard-coordinator"
anchor: "debug-info-wireguard-coordinator"
terms: ["debug","info","wireguard","coordinator","returns","diagnostic","state","manages","tailnet","connections","example","request","curl","http","coder","server","8080","session","token","section","tools","ietf","code","samples","apikey","responses","status","meaning","description","schema","perform","operation","must","authenticated","learn","more"]
hash: "4e54b63286f5036c622402f4c012cc6606d44379ec0fa3b766507f343f86b618"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/debug/coordinator \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/debug#debug-info-wireguard-coordinator"},{"kind":"code","literal":"GET /api/v2/debug/coordinator","chunkId":"reference/api/debug#debug-info-wireguard-coordinator"},{"kind":"value","literal":"section-6","chunkId":"reference/api/debug#debug-info-wireguard-coordinator"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/debug#debug-info-wireguard-coordinator"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/debug#debug-info-wireguard-coordinator"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/debug#debug-info-wireguard-coordinator"}]
sources: [{"chunkId":"reference/api/debug#debug-info-wireguard-coordinator","url":"/docs/reference/api/debug#debug-info-wireguard-coordinator","anchor":"debug-info-wireguard-coordinator"}]
---

Returns diagnostic state for the WireGuard coordinator that manages tailnet connections.
