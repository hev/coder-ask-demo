---
id: "reference/api/agents#post-workspace-agent-log-source"
title: "Agents"
heading: "Post workspace agent log source"
group: "Reference"
order: 1142
url: "/docs/reference/api/agents#post-workspace-agent-log-source"
anchor: "post-workspace-agent-log-source"
terms: ["post","workspace","agent","source","documents","endpoint","registers","calling","example","request","curl","http","coder","server","8080","workspaceagents","content","type","application","json","accept","session","token","display","name","string","icon","created","2019","24t14","497f6eca","6276","4993","bfeb","53cbbbba6f08","7ad2e618","fea7","4c1a","b70a","f501566a72f1"]
hash: "cdb72c5ecb205dd529ad9ca27366538632d645a20041d54d9f49eea21ca74499"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/workspaceagents/me/log-source \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/agents#post-workspace-agent-log-source"},{"kind":"code","literal":"{\n  \"display_name\": \"string\",\n  \"icon\": \"string\",\n  \"id\": \"string\"\n}","chunkId":"reference/api/agents#post-workspace-agent-log-source"},{"kind":"code","literal":"{\n  \"created_at\": \"2019-08-24T14:15:22Z\",\n  \"display_name\": \"string\",\n  \"icon\": \"string\",\n  \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n  \"workspace_agent_id\": \"7ad2e618-fea7-4c1a-b70a-f501566a72f1\"\n}","chunkId":"reference/api/agents#post-workspace-agent-log-source"},{"kind":"code","literal":"POST /api/v2/workspaceagents/me/log-source","chunkId":"reference/api/agents#post-workspace-agent-log-source"},{"kind":"code","literal":"body","chunkId":"reference/api/agents#post-workspace-agent-log-source"},{"kind":"value","literal":"section-6","chunkId":"reference/api/agents#post-workspace-agent-log-source"},{"kind":"value","literal":"agentsdk.PostLogSourceRequest","chunkId":"reference/api/agents#post-workspace-agent-log-source"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/agents#post-workspace-agent-log-source"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/agents#post-workspace-agent-log-source"},{"kind":"value","literal":"codersdk.WorkspaceAgentLogSource","chunkId":"reference/api/agents#post-workspace-agent-log-source"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/agents#post-workspace-agent-log-source"}]
sources: [{"chunkId":"reference/api/agents#post-workspace-agent-log-source","url":"/docs/reference/api/agents#post-workspace-agent-log-source","anchor":"post-workspace-agent-log-source"}]
---

Documents the endpoint that registers a new log source for the calling workspace agent.
