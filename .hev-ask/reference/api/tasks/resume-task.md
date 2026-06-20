---
id: "reference/api/tasks#resume-task"
title: "Tasks"
heading: "Resume task"
group: "Reference"
order: 1916
url: "/docs/reference/api/tasks#resume-task"
anchor: "resume-task"
terms: ["resume","task","resumes","previously","paused","restarting","backing","workspace","build","returns","resulting","example","request","curl","post","http","coder","server","8080","tasks","user","accept","application","json","session","token","section","tools","ietf","codersdk","resumetaskresponse","code","samples","apikey","parameters","name","type","required","description","path"]
hash: "6a27feca51a13e681ae6183aeb697f0995464e2cffe99c705a72b9d3b9302db4"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/tasks/{user}/{task}/resume \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/tasks#resume-task"},{"kind":"code","literal":"POST /api/v2/tasks/{user}/{task}/resume","chunkId":"reference/api/tasks#resume-task"},{"kind":"code","literal":"user","chunkId":"reference/api/tasks#resume-task"},{"kind":"code","literal":"task","chunkId":"reference/api/tasks#resume-task"},{"kind":"value","literal":"section-6","chunkId":"reference/api/tasks#resume-task"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/tasks#resume-task"},{"kind":"value","literal":"section-6.3.3","chunkId":"reference/api/tasks#resume-task"},{"kind":"value","literal":"codersdk.ResumeTaskResponse","chunkId":"reference/api/tasks#resume-task"},{"kind":"value","literal":"6.3.3","chunkId":"reference/api/tasks#resume-task"}]
sources: [{"chunkId":"reference/api/tasks#resume-task","url":"/docs/reference/api/tasks#resume-task","anchor":"resume-task"}]
---

Resumes a previously paused AI task by ID, restarting its backing workspace build, and returns the resulting build.
