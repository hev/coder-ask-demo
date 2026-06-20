---
id: "reference/api/enterprise#upsert-group-ai-budget"
title: "Enterprise"
heading: "Upsert group AI budget"
group: "Reference"
order: 1297
url: "/docs/reference/api/enterprise#upsert-group-ai-budget"
anchor: "upsert-group-ai-budget"
terms: ["upsert","group","budget","creates","updates","spend","expressed","micro","dollar","limit","example","request","curl","http","coder","server","8080","groups","content","type","application","json","accept","session","token","micros","created","2019","24t14","306db4e0","7449","4501","b76f","075576fe2d8f","updated","body","section","codersdk","upsertgroupaibudgetrequest","tools"]
hash: "8e53dd6678cab729555e9b16023ff6bd5b47ab41a13cb27c0d654740f21c42b0"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/groups/{group}/ai/budget \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#upsert-group-ai-budget"},{"kind":"code","literal":"{\n  \"spend_limit_micros\": 0\n}","chunkId":"reference/api/enterprise#upsert-group-ai-budget"},{"kind":"code","literal":"{\n  \"created_at\": \"2019-08-24T14:15:22Z\",\n  \"group_id\": \"306db4e0-7449-4501-b76f-075576fe2d8f\",\n  \"spend_limit_micros\": 0,\n  \"updated_at\": \"2019-08-24T14:15:22Z\"\n}","chunkId":"reference/api/enterprise#upsert-group-ai-budget"},{"kind":"code","literal":"PUT /api/v2/groups/{group}/ai/budget","chunkId":"reference/api/enterprise#upsert-group-ai-budget"},{"kind":"code","literal":"group","chunkId":"reference/api/enterprise#upsert-group-ai-budget"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#upsert-group-ai-budget"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#upsert-group-ai-budget"},{"kind":"value","literal":"codersdk.UpsertGroupAIBudgetRequest","chunkId":"reference/api/enterprise#upsert-group-ai-budget"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#upsert-group-ai-budget"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#upsert-group-ai-budget"},{"kind":"value","literal":"codersdk.GroupAIBudget","chunkId":"reference/api/enterprise#upsert-group-ai-budget"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#upsert-group-ai-budget"}]
sources: [{"chunkId":"reference/api/enterprise#upsert-group-ai-budget","url":"/docs/reference/api/enterprise#upsert-group-ai-budget","anchor":"upsert-group-ai-budget"}]
---

Creates or updates a group's AI spend budget, expressed as a micro-dollar spend limit.
