---
id: "admin/monitoring/health-check#database"
title: "Health Check"
heading: "Database"
group: "Administration"
order: 243
url: "/docs/admin/monitoring/health-check#database"
anchor: "database"
terms: ["database","describes","health","check","coder","runs","short","query","confirm","reachability","measures","median","latency","covers","error","codes","failed","ping","investigate","high","review","sizing","raise","threshold","prometheus","collect","metrics","trace","continuously","executes","validate","reach","configured","also","attempts","edb01","problem","code","returned","attempt"]
hash: "893103819e4b2f9d5bd08ebcffb79556d5db4c3bc6b1176aa720d9bcfac90001"
mode: "agent-primary"
facts: [{"kind":"flag","literal":"--health-check-threshold-database","chunkId":"admin/monitoring/health-check#database"},{"kind":"flag","literal":"--prometheus-collect-db-metrics","chunkId":"admin/monitoring/health-check#database"},{"kind":"flag","literal":"--trace","chunkId":"admin/monitoring/health-check#database"}]
sources: [{"chunkId":"admin/monitoring/health-check#database","url":"/docs/admin/monitoring/health-check#database","anchor":"database"}]
---

Describes the database health check, where Coder runs a short query to confirm reachability and measures median latency. Covers the error codes for a failed database ping (investigate database health) and high latency (review database sizing or raise the threshold).
