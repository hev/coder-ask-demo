---
id: "reference/api/audit#get-audit-logs"
title: "Audit"
heading: "Get audit logs"
group: "Reference"
order: 1164
url: "/docs/reference/api/audit#get-audit-logs"
anchor: "get-audit-logs"
terms: ["audit","logs","documents","endpoint","returns","entries","search","pagination","entry","records","action","actor","resource","diff","timestamp","example","request","curl","http","coder","server","8080","limit","accept","application","json","session","token","offset","section","tools","ietf","codersdk","auditlogresponse","code","samples","apikey","parameters","name","type"]
hash: "0257393bff60a3776b0b6f366fb9482fb5cd3c10d46811c54012074fdeb332d0"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/audit?limit=0 \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/audit#get-audit-logs"},{"kind":"code","literal":"GET /api/v2/audit","chunkId":"reference/api/audit#get-audit-logs"},{"kind":"code","literal":"limit","chunkId":"reference/api/audit#get-audit-logs"},{"kind":"code","literal":"offset","chunkId":"reference/api/audit#get-audit-logs"},{"kind":"value","literal":"section-6","chunkId":"reference/api/audit#get-audit-logs"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/audit#get-audit-logs"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/audit#get-audit-logs"},{"kind":"value","literal":"codersdk.AuditLogResponse","chunkId":"reference/api/audit#get-audit-logs"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/audit#get-audit-logs"}]
sources: [{"chunkId":"reference/api/audit#get-audit-logs","url":"/docs/reference/api/audit#get-audit-logs","anchor":"get-audit-logs"}]
---

Documents the endpoint that returns audit log entries with search and pagination, where each entry records the action, actor, resource, diff, IP, and timestamp.
