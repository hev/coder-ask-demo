---
id: "reference/api/agents#get-workspace-agent-by-id"
title: "Agents"
heading: "Get workspace agent by ID"
group: "Reference"
order: 1135
url: "/docs/reference/api/agents#get-workspace-agent-by-id"
anchor: "get-workspace-agent-by-id"
terms: ["workspace","agent","documents","endpoint","returns","full","details","including","apps","health","lifecycle","state","environment","scripts","connection","timing","example","request","curl","http","coder","server","8080","workspaceagents","workspaceagent","accept","application","json","session","token","section","tools","ietf","codersdk","code","samples","apikey","parameters","name","type"]
hash: "0ae9daf8407bb1752f409e02558af09d740bd961834fc815307190c24697274b"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaceagents/{workspaceagent} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/agents#get-workspace-agent-by-id"},{"kind":"code","literal":"GET /api/v2/workspaceagents/{workspaceagent}","chunkId":"reference/api/agents#get-workspace-agent-by-id"},{"kind":"code","literal":"workspaceagent","chunkId":"reference/api/agents#get-workspace-agent-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/agents#get-workspace-agent-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/agents#get-workspace-agent-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/agents#get-workspace-agent-by-id"},{"kind":"value","literal":"codersdk.WorkspaceAgent","chunkId":"reference/api/agents#get-workspace-agent-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/agents#get-workspace-agent-by-id"}]
sources: [{"chunkId":"reference/api/agents#get-workspace-agent-by-id","url":"/docs/reference/api/agents#get-workspace-agent-by-id","anchor":"get-workspace-agent-by-id"}]
---

Documents the endpoint that returns full details for a workspace agent by ID, including its apps, health, lifecycle state, environment, scripts, and connection timing.
