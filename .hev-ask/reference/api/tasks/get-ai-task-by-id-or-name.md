---
id: "reference/api/tasks#get-ai-task-by-id-or-name"
title: "Tasks"
heading: "Get AI task by ID or name"
group: "Reference"
order: 1912
url: "/docs/reference/api/tasks#get-ai-task-by-id-or-name"
anchor: "get-ai-task-by-id-or-name"
terms: ["task","name","returns","single","details","including","current","state","status","associated","workspace","agent","info","example","request","curl","http","coder","server","8080","tasks","user","accept","application","json","session","token","section","tools","ietf","codersdk","code","samples","apikey","parameters","type","required","description","path","string"]
hash: "959ed1196b365f81a1a04a4965e3416c33b077720d2d0abd082590e5bc7242c5"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/tasks/{user}/{task} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/tasks#get-ai-task-by-id-or-name"},{"kind":"code","literal":"GET /api/v2/tasks/{user}/{task}","chunkId":"reference/api/tasks#get-ai-task-by-id-or-name"},{"kind":"code","literal":"user","chunkId":"reference/api/tasks#get-ai-task-by-id-or-name"},{"kind":"code","literal":"task","chunkId":"reference/api/tasks#get-ai-task-by-id-or-name"},{"kind":"value","literal":"section-6","chunkId":"reference/api/tasks#get-ai-task-by-id-or-name"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/tasks#get-ai-task-by-id-or-name"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/tasks#get-ai-task-by-id-or-name"},{"kind":"value","literal":"codersdk.Task","chunkId":"reference/api/tasks#get-ai-task-by-id-or-name"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/tasks#get-ai-task-by-id-or-name"}]
sources: [{"chunkId":"reference/api/tasks#get-ai-task-by-id-or-name","url":"/docs/reference/api/tasks#get-ai-task-by-id-or-name","anchor":"get-ai-task-by-id-or-name"}]
---

Returns a single AI task's details, including its current state, status, and associated workspace and agent info.
