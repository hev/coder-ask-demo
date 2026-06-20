---
id: "reference/api/tasks#delete-ai-task"
title: "Tasks"
heading: "Delete AI task"
group: "Reference"
order: 1911
url: "/docs/reference/api/tasks#delete-ai-task"
anchor: "delete-ai-task"
terms: ["delete","task","deletes","identified","name","user","example","request","curl","http","coder","server","8080","tasks","session","token","section","tools","ietf","code","samples","apikey","parameters","type","required","description","path","string","true","username","authenticated","responses","status","meaning","schema","accepted","perform","operation","must","learn"]
hash: "318bd001a87d185c8cb602fa1a625811a435eb6b62881018fe267f8c9e83f228"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/tasks/{user}/{task} \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/tasks#delete-ai-task"},{"kind":"code","literal":"DELETE /api/v2/tasks/{user}/{task}","chunkId":"reference/api/tasks#delete-ai-task"},{"kind":"code","literal":"user","chunkId":"reference/api/tasks#delete-ai-task"},{"kind":"code","literal":"task","chunkId":"reference/api/tasks#delete-ai-task"},{"kind":"value","literal":"section-6","chunkId":"reference/api/tasks#delete-ai-task"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/tasks#delete-ai-task"},{"kind":"value","literal":"section-6.3.3","chunkId":"reference/api/tasks#delete-ai-task"},{"kind":"value","literal":"6.3.3","chunkId":"reference/api/tasks#delete-ai-task"}]
sources: [{"chunkId":"reference/api/tasks#delete-ai-task","url":"/docs/reference/api/tasks#delete-ai-task","anchor":"delete-ai-task"}]
---

Deletes an AI task, identified by task ID or name, for a user.
