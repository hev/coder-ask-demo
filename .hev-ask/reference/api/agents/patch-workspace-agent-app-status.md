---
id: "reference/api/agents#patch-workspace-agent-app-status"
title: "Agents"
heading: "Patch workspace agent app status"
group: "Reference"
order: 1140
url: "/docs/reference/api/agents#patch-workspace-agent-app-status"
anchor: "patch-workspace-agent-app-status"
terms: ["patch","workspace","agent","status","documents","endpoint","updates","reported","calling","example","request","curl","http","coder","server","8080","workspaceagents","content","type","application","json","accept","session","token","slug","string","icon","message","needs","user","attention","true","state","working","detail","validations","field","body","section","agentsdk"]
hash: "a92dac42cd05b7ff144ae1593868b3a5f9aa2db8b588468f593449de1720a240"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/workspaceagents/me/app-status \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/agents#patch-workspace-agent-app-status"},{"kind":"code","literal":"{\n  \"app_slug\": \"string\",\n  \"icon\": \"string\",\n  \"message\": \"string\",\n  \"needs_user_attention\": true,\n  \"state\": \"working\",\n  \"uri\": \"string\"\n}","chunkId":"reference/api/agents#patch-workspace-agent-app-status"},{"kind":"code","literal":"{\n  \"detail\": \"string\",\n  \"message\": \"string\",\n  \"validations\": [\n    {\n      \"detail\": \"string\",\n      \"field\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/agents#patch-workspace-agent-app-status"},{"kind":"code","literal":"PATCH /api/v2/workspaceagents/me/app-status","chunkId":"reference/api/agents#patch-workspace-agent-app-status"},{"kind":"code","literal":"body","chunkId":"reference/api/agents#patch-workspace-agent-app-status"},{"kind":"value","literal":"section-6","chunkId":"reference/api/agents#patch-workspace-agent-app-status"},{"kind":"value","literal":"agentsdk.PatchAppStatus","chunkId":"reference/api/agents#patch-workspace-agent-app-status"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/agents#patch-workspace-agent-app-status"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/agents#patch-workspace-agent-app-status"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/agents#patch-workspace-agent-app-status"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/agents#patch-workspace-agent-app-status"}]
sources: [{"chunkId":"reference/api/agents#patch-workspace-agent-app-status","url":"/docs/reference/api/agents#patch-workspace-agent-app-status","anchor":"patch-workspace-agent-app-status"}]
---

Documents the endpoint that updates the status of an app reported by the calling workspace agent.
