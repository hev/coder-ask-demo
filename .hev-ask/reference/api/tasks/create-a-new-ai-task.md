---
id: "reference/api/tasks#create-a-new-ai-task"
title: "Tasks"
heading: "Create a new AI task"
group: "Reference"
order: 1910
url: "/docs/reference/api/tasks#create-a-new-ai-task"
anchor: "create-a-new-ai-task"
terms: ["create","task","starts","coding","agent","user","template","version","initial","prompt","provisioning","backing","workspace","example","request","curl","post","http","coder","server","8080","tasks","content","type","application","json","accept","session","token","display","name","string","input","0ba39c92","1f1b","4c32","aa3e","9925d7713eb1","preset","512a53a7"]
hash: "e3db185847963b0642d46e451d02414966834ce07991621129abe351acfa152c"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/tasks/{user} \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/tasks#create-a-new-ai-task"},{"kind":"code","literal":"{\n  \"display_name\": \"string\",\n  \"input\": \"string\",\n  \"name\": \"string\",\n  \"template_version_id\": \"0ba39c92-1f1b-4c32-aa3e-9925d7713eb1\",\n  \"template_version_preset_id\": \"512a53a7-30da-446e-a1fc-713c630baff1\"\n}","chunkId":"reference/api/tasks#create-a-new-ai-task"},{"kind":"code","literal":"POST /api/v2/tasks/{user}","chunkId":"reference/api/tasks#create-a-new-ai-task"},{"kind":"code","literal":"user","chunkId":"reference/api/tasks#create-a-new-ai-task"},{"kind":"code","literal":"body","chunkId":"reference/api/tasks#create-a-new-ai-task"},{"kind":"value","literal":"section-6","chunkId":"reference/api/tasks#create-a-new-ai-task"},{"kind":"value","literal":"codersdk.CreateTaskRequest","chunkId":"reference/api/tasks#create-a-new-ai-task"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/tasks#create-a-new-ai-task"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/tasks#create-a-new-ai-task"},{"kind":"value","literal":"codersdk.Task","chunkId":"reference/api/tasks#create-a-new-ai-task"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/tasks#create-a-new-ai-task"}]
sources: [{"chunkId":"reference/api/tasks#create-a-new-ai-task","url":"/docs/reference/api/tasks#create-a-new-ai-task","anchor":"create-a-new-ai-task"}]
---

Starts a new AI coding-agent task for a user from a template version and an initial prompt, provisioning its backing workspace.
