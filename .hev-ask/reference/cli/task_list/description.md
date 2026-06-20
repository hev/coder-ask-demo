---
id: "reference/cli/task_list#description"
title: "task list"
heading: "Description"
group: "Reference"
order: 2406
url: "/docs/reference/cli/task_list#description"
anchor: "description"
terms: ["description","gives","examples","listing","tasks","another","user","viewable","filtered","status","only","list","current","coder","task","specific","someone","else","view","running","above","show","quiet"]
hash: "152e1d64f72de964ed9333a2b6fc5c38ca21e9e3f07e35b15716fcccb0a864be"
mode: "source-primary"
facts: [{"kind":"code","literal":"- List tasks for the current user.:\n\n     $ coder task list\n\n  - List tasks for a specific user.:\n\n     $ coder task list --user someone-else\n\n  - List all tasks you can view.:\n\n     $ coder task list --all\n\n  - List all your running tasks.:\n\n     $ coder task list --status running\n\n  - As above, but only show IDs.:\n\n     $ coder task list --status running --quiet","chunkId":"reference/cli/task_list#description"}]
sources: [{"chunkId":"reference/cli/task_list#description","url":"/docs/reference/cli/task_list#description","anchor":"description"}]
---

Gives examples of listing your own tasks, another user's tasks, all viewable tasks, tasks filtered by status, and IDs only.
