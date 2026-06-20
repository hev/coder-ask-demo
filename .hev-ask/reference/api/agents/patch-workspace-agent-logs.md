---
id: "reference/api/agents#patch-workspace-agent-logs"
title: "Agents"
heading: "Patch workspace agent logs"
group: "Reference"
order: 1141
url: "/docs/reference/api/agents#patch-workspace-agent-logs"
anchor: "patch-workspace-agent-logs"
terms: ["patch","workspace","agent","logs","documents","endpoint","appends","calling","example","request","curl","http","coder","server","8080","workspaceagents","content","type","application","json","accept","session","token","source","string","created","level","trace","output","detail","message","validations","field","body","section","agentsdk","patchlogs","tools","ietf","codersdk"]
hash: "46931d9325962897bfe8d2891d9f533676dd6015b4a7fdbe4a46689801f7d5bf"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/workspaceagents/me/logs \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/agents#patch-workspace-agent-logs"},{"kind":"code","literal":"{\n  \"log_source_id\": \"string\",\n  \"logs\": [\n    {\n      \"created_at\": \"string\",\n      \"level\": \"trace\",\n      \"output\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/agents#patch-workspace-agent-logs"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/agents#patch-workspace-agent-logs"},{"kind":"code","literal":"PATCH /api/v2/workspaceagents/me/logs","chunkId":"reference/api/agents#patch-workspace-agent-logs"},{"kind":"code","literal":"body","chunkId":"reference/api/agents#patch-workspace-agent-logs"},{"kind":"value","literal":"section-6","chunkId":"reference/api/agents#patch-workspace-agent-logs"},{"kind":"value","literal":"agentsdk.PatchLogs","chunkId":"reference/api/agents#patch-workspace-agent-logs"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/agents#patch-workspace-agent-logs"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/agents#patch-workspace-agent-logs"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/agents#patch-workspace-agent-logs"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/agents#patch-workspace-agent-logs"}]
sources: [{"chunkId":"reference/api/agents#patch-workspace-agent-logs","url":"/docs/reference/api/agents#patch-workspace-agent-logs","anchor":"patch-workspace-agent-logs"}]
---

Documents the endpoint that appends logs from the calling workspace agent.
