---
id: "reference/api/tasks#upload-task-log-snapshot"
title: "Tasks"
heading: "Upload task log snapshot"
group: "Reference"
order: 1919
url: "/docs/reference/api/tasks#upload-task-log-snapshot"
anchor: "upload-task-log-snapshot"
terms: ["upload","task","snapshot","workspace","agent","specified","format","example","request","curl","post","http","coder","server","8080","workspaceagents","tasks","agentapi","content","type","application","json","session","token","body","section","tools","ietf","code","samples","apikey","parameter","parameters","name","required","description","path","string","uuid","true"]
hash: "a1a49b0c9ff150e476352412e396b783d711f12922a6ec9f0b2492f27a0d1007"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/workspaceagents/me/tasks/{task}/log-snapshot?format=agentapi \\\n  -H 'Content-Type: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/tasks#upload-task-log-snapshot"},{"kind":"code","literal":"{}","chunkId":"reference/api/tasks#upload-task-log-snapshot"},{"kind":"code","literal":"POST /api/v2/workspaceagents/me/tasks/{task}/log-snapshot","chunkId":"reference/api/tasks#upload-task-log-snapshot"},{"kind":"code","literal":"task","chunkId":"reference/api/tasks#upload-task-log-snapshot"},{"kind":"code","literal":"format","chunkId":"reference/api/tasks#upload-task-log-snapshot"},{"kind":"code","literal":"body","chunkId":"reference/api/tasks#upload-task-log-snapshot"},{"kind":"code","literal":"agentapi","chunkId":"reference/api/tasks#upload-task-log-snapshot"},{"kind":"value","literal":"section-6","chunkId":"reference/api/tasks#upload-task-log-snapshot"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/tasks#upload-task-log-snapshot"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/tasks#upload-task-log-snapshot"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/tasks#upload-task-log-snapshot"}]
sources: [{"chunkId":"reference/api/tasks#upload-task-log-snapshot","url":"/docs/reference/api/tasks#upload-task-log-snapshot","anchor":"upload-task-log-snapshot"}]
---

Used by the workspace agent to upload a log snapshot for a task in a specified format.
