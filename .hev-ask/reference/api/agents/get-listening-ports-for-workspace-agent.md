---
id: "reference/api/agents#get-listening-ports-for-workspace-agent"
title: "Agents"
heading: "Get listening ports for workspace agent"
group: "Reference"
order: 1132
url: "/docs/reference/api/agents#get-listening-ports-for-workspace-agent"
anchor: "get-listening-ports-for-workspace-agent"
terms: ["listening","ports","workspace","agent","documents","endpoint","lists","example","request","curl","http","coder","server","8080","workspaceagents","workspaceagent","accept","application","json","session","token","network","string","port","process","name","section","tools","ietf","codersdk","workspaceagentlisteningportsresponse","code","samples","apikey","parameters","type","required","description","path","uuid"]
hash: "b2f7a8623085fefb0b09654b5ceecde436801249bb8ad9415ac327860e7310c3"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaceagents/{workspaceagent}/listening-ports \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/agents#get-listening-ports-for-workspace-agent"},{"kind":"code","literal":"{\n  \"ports\": [\n    {\n      \"network\": \"string\",\n      \"port\": 0,\n      \"process_name\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/agents#get-listening-ports-for-workspace-agent"},{"kind":"code","literal":"GET /api/v2/workspaceagents/{workspaceagent}/listening-ports","chunkId":"reference/api/agents#get-listening-ports-for-workspace-agent"},{"kind":"code","literal":"workspaceagent","chunkId":"reference/api/agents#get-listening-ports-for-workspace-agent"},{"kind":"value","literal":"section-6","chunkId":"reference/api/agents#get-listening-ports-for-workspace-agent"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/agents#get-listening-ports-for-workspace-agent"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/agents#get-listening-ports-for-workspace-agent"},{"kind":"value","literal":"codersdk.WorkspaceAgentListeningPortsResponse","chunkId":"reference/api/agents#get-listening-ports-for-workspace-agent"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/agents#get-listening-ports-for-workspace-agent"}]
sources: [{"chunkId":"reference/api/agents#get-listening-ports-for-workspace-agent","url":"/docs/reference/api/agents#get-listening-ports-for-workspace-agent","anchor":"get-listening-ports-for-workspace-agent"}]
---

Documents the endpoint that lists the ports a workspace agent is listening on.
