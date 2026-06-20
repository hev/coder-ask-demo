---
id: "reference/api/agents#get-workspace-agent-reinitialization"
title: "Agents"
heading: "Get workspace agent reinitialization"
group: "Reference"
order: 1138
url: "/docs/reference/api/agents#get-workspace-agent-reinitialization"
anchor: "get-workspace-agent-reinitialization"
terms: ["workspace","agent","reinitialization","documents","endpoint","returns","event","such","prebuilt","claimed","optionally","opting","durable","reinit","checks","example","request","curl","http","coder","server","8080","workspaceagents","accept","application","json","session","token","owner","8826ee2e","7933","4665","aef2","2393f84a0d05","reason","prebuild","0967198e","ec7b","4c6b","b4d3"]
hash: "56473bb0536dc9a28804c4f15d00fad6432e68272ea890007f687d0b43a8b295"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaceagents/me/reinit \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/agents#get-workspace-agent-reinitialization"},{"kind":"code","literal":"{\n  \"owner_id\": \"8826ee2e-7933-4665-aef2-2393f84a0d05\",\n  \"reason\": \"prebuild_claimed\",\n  \"workspace_id\": \"0967198e-ec7b-4c6b-b4d3-f71244cadbe9\"\n}","chunkId":"reference/api/agents#get-workspace-agent-reinitialization"},{"kind":"code","literal":"GET /api/v2/workspaceagents/me/reinit","chunkId":"reference/api/agents#get-workspace-agent-reinitialization"},{"kind":"code","literal":"wait","chunkId":"reference/api/agents#get-workspace-agent-reinitialization"},{"kind":"value","literal":"section-6","chunkId":"reference/api/agents#get-workspace-agent-reinitialization"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/agents#get-workspace-agent-reinitialization"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/agents#get-workspace-agent-reinitialization"},{"kind":"value","literal":"agentsdk.ReinitializationEvent","chunkId":"reference/api/agents#get-workspace-agent-reinitialization"},{"kind":"value","literal":"section-6.5.8","chunkId":"reference/api/agents#get-workspace-agent-reinitialization"},{"kind":"value","literal":"codersdk.Response","chunkId":"reference/api/agents#get-workspace-agent-reinitialization"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/agents#get-workspace-agent-reinitialization"},{"kind":"value","literal":"6.5.8","chunkId":"reference/api/agents#get-workspace-agent-reinitialization"}]
sources: [{"chunkId":"reference/api/agents#get-workspace-agent-reinitialization","url":"/docs/reference/api/agents#get-workspace-agent-reinitialization","anchor":"get-workspace-agent-reinitialization"}]
---

Documents the endpoint that returns a workspace agent reinitialization event, such as when a prebuilt workspace is claimed, optionally opting into durable reinit checks.
