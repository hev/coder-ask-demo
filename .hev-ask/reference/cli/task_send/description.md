---
id: "reference/cli/task_send#description"
title: "task send"
heading: "Description"
group: "Reference"
order: 2422
url: "/docs/reference/cli/task_send#description"
anchor: "description"
terms: ["description","explains","resume","wait","behavior","gives","examples","sending","direct","input","stdin","task","send","paused","automatically","resumed","before","sent","initializing","become","ready","coder","task1","please","also","unit","tests","echo"]
hash: "05eb6bf8c122a54fc29019af2ba40356b1cdf6eb2dc851f536e5a1fdbad3d537"
mode: "source-primary"
facts: [{"kind":"code","literal":"Send input to a task. If the task is paused, it will be automatically resumed before input is sent. If the task is initializing, it will wait for the task to become ready.\n  - Send direct input to a task:\n\n     $ coder task send task1 \"Please also add unit tests\"\n\n  - Send input from stdin to a task:\n\n     $ echo \"Please also add unit tests\" | coder task send task1 --stdin","chunkId":"reference/cli/task_send#description"}]
sources: [{"chunkId":"reference/cli/task_send#description","url":"/docs/reference/cli/task_send#description","anchor":"description"}]
---

Explains the resume/wait behavior and gives examples of sending direct input and input from stdin to a task.
