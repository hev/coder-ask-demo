---
id: "reference/api/enterprise#get-group-ai-budget"
title: "Enterprise"
heading: "Get group AI budget"
group: "Reference"
order: 1233
url: "/docs/reference/api/enterprise#get-group-ai-budget"
anchor: "get-group-ai-budget"
terms: ["group","budget","returns","spend","configured","expressed","micro","dollar","limit","example","request","curl","http","coder","server","8080","groups","accept","application","json","session","token","created","2019","24t14","306db4e0","7449","4501","b76f","075576fe2d8f","micros","updated","section","tools","ietf","codersdk","groupaibudget","code","samples","apikey"]
hash: "2fcb6c559cb44c69d24642aaf1096a4a32d8415438af261918e85fef7686bd2e"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/groups/{group}/ai/budget \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-group-ai-budget"},{"kind":"code","literal":"{\n  \"created_at\": \"2019-08-24T14:15:22Z\",\n  \"group_id\": \"306db4e0-7449-4501-b76f-075576fe2d8f\",\n  \"spend_limit_micros\": 0,\n  \"updated_at\": \"2019-08-24T14:15:22Z\"\n}","chunkId":"reference/api/enterprise#get-group-ai-budget"},{"kind":"code","literal":"GET /api/v2/groups/{group}/ai/budget","chunkId":"reference/api/enterprise#get-group-ai-budget"},{"kind":"code","literal":"group","chunkId":"reference/api/enterprise#get-group-ai-budget"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-group-ai-budget"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-group-ai-budget"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-group-ai-budget"},{"kind":"value","literal":"codersdk.GroupAIBudget","chunkId":"reference/api/enterprise#get-group-ai-budget"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-group-ai-budget"}]
sources: [{"chunkId":"reference/api/enterprise#get-group-ai-budget","url":"/docs/reference/api/enterprise#get-group-ai-budget","anchor":"get-group-ai-budget"}]
---

Returns the AI spend budget configured for a group, expressed as a micro-dollar spend limit.
