---
id: "reference/api/agents#coordinate-workspace-agent"
title: "Agents"
heading: "Coordinate workspace agent"
group: "Reference"
order: 1128
url: "/docs/reference/api/agents#coordinate-workspace-agent"
anchor: "coordinate-workspace-agent"
terms: ["coordinate","workspace","agent","documents","endpoint","establishes","coordination","connection","upgrading","protocol","example","request","curl","http","coder","server","8080","workspaceagents","workspaceagent","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","string","uuid","true","responses","status","meaning","schema"]
hash: "4c22f8b8f7f8db4d65c49bdb9cf5c844399e752caf2566591a29c87f3d0eaaf2"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaceagents/{workspaceagent}/coordinate \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/agents#coordinate-workspace-agent"},{"kind":"code","literal":"GET /api/v2/workspaceagents/{workspaceagent}/coordinate","chunkId":"reference/api/agents#coordinate-workspace-agent"},{"kind":"code","literal":"workspaceagent","chunkId":"reference/api/agents#coordinate-workspace-agent"},{"kind":"value","literal":"section-6","chunkId":"reference/api/agents#coordinate-workspace-agent"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/agents#coordinate-workspace-agent"},{"kind":"value","literal":"section-6.2.2","chunkId":"reference/api/agents#coordinate-workspace-agent"},{"kind":"value","literal":"6.2.2","chunkId":"reference/api/agents#coordinate-workspace-agent"}]
sources: [{"chunkId":"reference/api/agents#coordinate-workspace-agent","url":"/docs/reference/api/agents#coordinate-workspace-agent","anchor":"coordinate-workspace-agent"}]
---

Documents the endpoint that establishes a coordination connection to a workspace agent, upgrading the protocol.
