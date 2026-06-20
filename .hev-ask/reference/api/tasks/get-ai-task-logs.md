---
id: "reference/api/tasks#get-ai-task-logs"
title: "Tasks"
heading: "Get AI task logs"
group: "Reference"
order: 1913
url: "/docs/reference/api/tasks#get-ai-task-logs"
anchor: "get-ai-task-logs"
terms: ["task","logs","returns","produced","optionally","point","time","snapshot","example","request","curl","http","coder","server","8080","tasks","user","accept","application","json","session","token","content","string","2019","24t14","type","input","true","section","tools","ietf","codersdk","tasklogsresponse","code","samples","apikey","parameters","name","required"]
hash: "994001b749e1c2255c0c435a6dbb66d0bc2dfec8daa1207a73408c0cad6dfb64"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/tasks/{user}/{task}/logs \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/tasks#get-ai-task-logs"},{"kind":"code","literal":"{\n  \"logs\": [\n    {\n      \"content\": \"string\",\n      \"id\": 0,\n      \"time\": \"2019-08-24T14:15:22Z\",\n      \"type\": \"input\"\n    }\n  ],\n  \"snapshot\": true,\n  \"snapshot_at\": \"string\"\n}","chunkId":"reference/api/tasks#get-ai-task-logs"},{"kind":"code","literal":"GET /api/v2/tasks/{user}/{task}/logs","chunkId":"reference/api/tasks#get-ai-task-logs"},{"kind":"code","literal":"user","chunkId":"reference/api/tasks#get-ai-task-logs"},{"kind":"code","literal":"task","chunkId":"reference/api/tasks#get-ai-task-logs"},{"kind":"value","literal":"section-6","chunkId":"reference/api/tasks#get-ai-task-logs"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/tasks#get-ai-task-logs"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/tasks#get-ai-task-logs"},{"kind":"value","literal":"codersdk.TaskLogsResponse","chunkId":"reference/api/tasks#get-ai-task-logs"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/tasks#get-ai-task-logs"}]
sources: [{"chunkId":"reference/api/tasks#get-ai-task-logs","url":"/docs/reference/api/tasks#get-ai-task-logs","anchor":"get-ai-task-logs"}]
---

Returns the logs produced by an AI task, optionally as a point-in-time snapshot.
