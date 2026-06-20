---
id: "reference/api/enterprise#delete-group-ai-budget"
title: "Enterprise"
heading: "Delete group AI budget"
group: "Reference"
order: 1219
url: "/docs/reference/api/enterprise#delete-group-ai-budget"
anchor: "delete-group-ai-budget"
terms: ["delete","group","budget","removes","spend","configured","returning","content","success","example","request","curl","http","coder","server","8080","groups","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","string","uuid","true","responses","status","meaning","schema","perform","operation"]
hash: "84d42a4bcf5f68fca07c5bc91efa31683b47432599e7a47797794069ee8baace"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/groups/{group}/ai/budget \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#delete-group-ai-budget"},{"kind":"code","literal":"DELETE /api/v2/groups/{group}/ai/budget","chunkId":"reference/api/enterprise#delete-group-ai-budget"},{"kind":"code","literal":"group","chunkId":"reference/api/enterprise#delete-group-ai-budget"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#delete-group-ai-budget"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#delete-group-ai-budget"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/enterprise#delete-group-ai-budget"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/enterprise#delete-group-ai-budget"}]
sources: [{"chunkId":"reference/api/enterprise#delete-group-ai-budget","url":"/docs/reference/api/enterprise#delete-group-ai-budget","anchor":"delete-group-ai-budget"}]
---

Removes the AI spend budget configured for a group, returning no content on success.
