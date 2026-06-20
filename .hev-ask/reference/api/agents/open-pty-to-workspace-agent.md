---
id: "reference/api/agents#open-pty-to-workspace-agent"
title: "Agents"
heading: "Open PTY to workspace agent"
group: "Reference"
order: 1139
url: "/docs/reference/api/agents#open-pty-to-workspace-agent"
anchor: "open-pty-to-workspace-agent"
terms: ["open","workspace","agent","documents","endpoint","opens","pseudo","terminal","connection","upgrading","protocol","example","request","curl","http","coder","server","8080","workspaceagents","workspaceagent","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","string","uuid","true","responses","status","meaning"]
hash: "1abaa519b3339de823c6ad07ec5526ffe295d04329813580ed59f8055351caf3"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaceagents/{workspaceagent}/pty \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/agents#open-pty-to-workspace-agent"},{"kind":"code","literal":"GET /api/v2/workspaceagents/{workspaceagent}/pty","chunkId":"reference/api/agents#open-pty-to-workspace-agent"},{"kind":"code","literal":"workspaceagent","chunkId":"reference/api/agents#open-pty-to-workspace-agent"},{"kind":"value","literal":"section-6","chunkId":"reference/api/agents#open-pty-to-workspace-agent"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/agents#open-pty-to-workspace-agent"},{"kind":"value","literal":"section-6.2.2","chunkId":"reference/api/agents#open-pty-to-workspace-agent"},{"kind":"value","literal":"6.2.2","chunkId":"reference/api/agents#open-pty-to-workspace-agent"}]
sources: [{"chunkId":"reference/api/agents#open-pty-to-workspace-agent","url":"/docs/reference/api/agents#open-pty-to-workspace-agent","anchor":"open-pty-to-workspace-agent"}]
---

Documents the endpoint that opens a pseudo-terminal connection to a workspace agent, upgrading the protocol.
