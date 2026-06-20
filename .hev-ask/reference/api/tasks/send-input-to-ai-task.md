---
id: "reference/api/tasks#send-input-to-ai-task"
title: "Tasks"
heading: "Send input to AI task"
group: "Reference"
order: 1917
url: "/docs/reference/api/tasks#send-input-to-ai-task"
anchor: "send-input-to-ai-task"
terms: ["send","input","task","sends","message","running","identified","name","example","request","curl","post","http","coder","server","8080","tasks","user","content","type","application","json","session","token","string","body","section","codersdk","tasksendrequest","tools","ietf","code","samples","apikey","parameter","parameters","required","description","path","true"]
hash: "e81569a3d3b9b931b3bc02ea16ae3bedb4e53d6993d99b6a20ded54bda110de8"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/tasks/{user}/{task}/send \\\n  -H 'Content-Type: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/tasks#send-input-to-ai-task"},{"kind":"code","literal":"{\n  \"input\": \"string\"\n}","chunkId":"reference/api/tasks#send-input-to-ai-task"},{"kind":"code","literal":"POST /api/v2/tasks/{user}/{task}/send","chunkId":"reference/api/tasks#send-input-to-ai-task"},{"kind":"code","literal":"user","chunkId":"reference/api/tasks#send-input-to-ai-task"},{"kind":"code","literal":"task","chunkId":"reference/api/tasks#send-input-to-ai-task"},{"kind":"code","literal":"body","chunkId":"reference/api/tasks#send-input-to-ai-task"},{"kind":"value","literal":"section-6","chunkId":"reference/api/tasks#send-input-to-ai-task"},{"kind":"value","literal":"codersdk.TaskSendRequest","chunkId":"reference/api/tasks#send-input-to-ai-task"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/tasks#send-input-to-ai-task"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/tasks#send-input-to-ai-task"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/tasks#send-input-to-ai-task"}]
sources: [{"chunkId":"reference/api/tasks#send-input-to-ai-task","url":"/docs/reference/api/tasks#send-input-to-ai-task","anchor":"send-input-to-ai-task"}]
---

Sends a new input message to a running AI task, identified by task ID or name.
