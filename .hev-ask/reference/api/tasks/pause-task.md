---
id: "reference/api/tasks#pause-task"
title: "Tasks"
heading: "Pause task"
group: "Reference"
order: 1915
url: "/docs/reference/api/tasks#pause-task"
anchor: "pause-task"
terms: ["pause","task","pauses","running","stopping","backing","workspace","build","returns","resulting","example","request","curl","post","http","coder","server","8080","tasks","user","accept","application","json","session","token","section","tools","ietf","codersdk","pausetaskresponse","code","samples","apikey","parameters","name","type","required","description","path","string"]
hash: "ccb739d9a49dbce53e2ff2fccd2220b8873bde6f3aa2ab0cdf35c6fe79de1808"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/tasks/{user}/{task}/pause \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/tasks#pause-task"},{"kind":"code","literal":"POST /api/v2/tasks/{user}/{task}/pause","chunkId":"reference/api/tasks#pause-task"},{"kind":"code","literal":"user","chunkId":"reference/api/tasks#pause-task"},{"kind":"code","literal":"task","chunkId":"reference/api/tasks#pause-task"},{"kind":"value","literal":"section-6","chunkId":"reference/api/tasks#pause-task"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/tasks#pause-task"},{"kind":"value","literal":"section-6.3.3","chunkId":"reference/api/tasks#pause-task"},{"kind":"value","literal":"codersdk.PauseTaskResponse","chunkId":"reference/api/tasks#pause-task"},{"kind":"value","literal":"6.3.3","chunkId":"reference/api/tasks#pause-task"}]
sources: [{"chunkId":"reference/api/tasks#pause-task","url":"/docs/reference/api/tasks#pause-task","anchor":"pause-task"}]
---

Pauses a running AI task by ID, stopping its backing workspace build, and returns the resulting build.
