---
id: "reference/api/workspaces#update-workspace-autostart-schedule-by-id"
title: "Workspaces"
heading: "Update workspace autostart schedule by ID"
group: "Reference"
order: 2014
url: "/docs/reference/api/workspaces#update-workspace-autostart-schedule-by-id"
anchor: "update-workspace-autostart-schedule-by-id"
terms: ["update","workspace","autostart","schedule","updates","determines","starts","automatically","example","request","curl","http","coder","server","8080","workspaces","content","type","application","json","session","token","string","body","section","codersdk","updateworkspaceautostartrequest","tools","ietf","code","samples","apikey","parameter","parameters","name","required","description","path","uuid","true"]
hash: "539aa2c65f64cc609fa8dbe92e8679ba79f7d107c08d8e96de5daf7da816817b"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/workspaces/{workspace}/autostart \\\n  -H 'Content-Type: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#update-workspace-autostart-schedule-by-id"},{"kind":"code","literal":"{\n  \"schedule\": \"string\"\n}","chunkId":"reference/api/workspaces#update-workspace-autostart-schedule-by-id"},{"kind":"code","literal":"PUT /api/v2/workspaces/{workspace}/autostart","chunkId":"reference/api/workspaces#update-workspace-autostart-schedule-by-id"},{"kind":"code","literal":"workspace","chunkId":"reference/api/workspaces#update-workspace-autostart-schedule-by-id"},{"kind":"code","literal":"body","chunkId":"reference/api/workspaces#update-workspace-autostart-schedule-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#update-workspace-autostart-schedule-by-id"},{"kind":"value","literal":"codersdk.UpdateWorkspaceAutostartRequest","chunkId":"reference/api/workspaces#update-workspace-autostart-schedule-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#update-workspace-autostart-schedule-by-id"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/workspaces#update-workspace-autostart-schedule-by-id"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/workspaces#update-workspace-autostart-schedule-by-id"}]
sources: [{"chunkId":"reference/api/workspaces#update-workspace-autostart-schedule-by-id","url":"/docs/reference/api/workspaces#update-workspace-autostart-schedule-by-id","anchor":"update-workspace-autostart-schedule-by-id"}]
---

Updates the autostart schedule that determines when a workspace starts automatically.
