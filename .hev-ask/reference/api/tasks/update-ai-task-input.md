---
id: "reference/api/tasks#update-ai-task-input"
title: "Tasks"
heading: "Update AI task input"
group: "Reference"
order: 1918
url: "/docs/reference/api/tasks#update-ai-task-input"
anchor: "update-ai-task-input"
terms: ["update","task","input","updates","stored","identified","name","example","request","curl","patch","http","coder","server","8080","tasks","user","content","type","application","json","session","token","string","body","section","codersdk","updatetaskinputrequest","tools","ietf","code","samples","apikey","parameter","parameters","required","description","path","true","username"]
hash: "f267ab6c35a08650ac5a95772817815857d432f93d9324664916331f1ab29484"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/tasks/{user}/{task}/input \\\n  -H 'Content-Type: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/tasks#update-ai-task-input"},{"kind":"code","literal":"{\n  \"input\": \"string\"\n}","chunkId":"reference/api/tasks#update-ai-task-input"},{"kind":"code","literal":"PATCH /api/v2/tasks/{user}/{task}/input","chunkId":"reference/api/tasks#update-ai-task-input"},{"kind":"code","literal":"user","chunkId":"reference/api/tasks#update-ai-task-input"},{"kind":"code","literal":"task","chunkId":"reference/api/tasks#update-ai-task-input"},{"kind":"code","literal":"body","chunkId":"reference/api/tasks#update-ai-task-input"},{"kind":"value","literal":"section-6","chunkId":"reference/api/tasks#update-ai-task-input"},{"kind":"value","literal":"codersdk.UpdateTaskInputRequest","chunkId":"reference/api/tasks#update-ai-task-input"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/tasks#update-ai-task-input"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/tasks#update-ai-task-input"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/tasks#update-ai-task-input"}]
sources: [{"chunkId":"reference/api/tasks#update-ai-task-input","url":"/docs/reference/api/tasks#update-ai-task-input","anchor":"update-ai-task-input"}]
---

Updates the stored input of an AI task, identified by task ID or name.
