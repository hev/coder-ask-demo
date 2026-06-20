---
id: "reference/api/tasks#list-ai-tasks"
title: "Tasks"
heading: "List AI tasks"
group: "Reference"
order: 1914
url: "/docs/reference/api/tasks#list-ai-tasks"
anchor: "list-ai-tasks"
terms: ["list","tasks","lists","optional","search","query","filter","owner","organization","status","example","request","curl","http","coder","server","8080","accept","application","json","session","token","section","tools","ietf","codersdk","taskslistresponse","code","samples","apikey","parameters","name","type","required","description","string","false","filtering","supports","responses"]
hash: "f700c52c0f85b67792e0a708a97a0113a9dd9045a7eba6a31b4024ba829c8257"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/tasks \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/tasks#list-ai-tasks"},{"kind":"code","literal":"GET /api/v2/tasks","chunkId":"reference/api/tasks#list-ai-tasks"},{"kind":"value","literal":"section-6","chunkId":"reference/api/tasks#list-ai-tasks"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/tasks#list-ai-tasks"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/tasks#list-ai-tasks"},{"kind":"value","literal":"codersdk.TasksListResponse","chunkId":"reference/api/tasks#list-ai-tasks"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/tasks#list-ai-tasks"}]
sources: [{"chunkId":"reference/api/tasks#list-ai-tasks","url":"/docs/reference/api/tasks#list-ai-tasks","anchor":"list-ai-tasks"}]
---

Lists AI tasks with an optional search query that can filter by owner, organization, or status.
