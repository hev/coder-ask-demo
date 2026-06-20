---
id: "reference/api/agents#removed-get-workspace-agent-git-auth"
title: "Agents"
heading: "Removed: Get workspace agent git auth"
group: "Reference"
order: 1145
url: "/docs/reference/api/agents#removed-get-workspace-agent-git-auth"
anchor: "removed-get-workspace-agent-git-auth"
terms: ["removed","workspace","agent","auth","documents","endpoint","retrieved","authentication","credentials","superseded","external","example","request","curl","http","coder","server","8080","workspaceagents","gitauth","match","string","accept","application","json","session","token","access","password","extra","type","username","listen","section","tools","ietf","agentsdk","externalauthresponse","code","samples"]
hash: "8a5c301d001e3ec7fef593dd0305c4cc5a3beaa1ced63420b498b88f767a1049"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaceagents/me/gitauth?match=string\u0026id=string \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/agents#removed-get-workspace-agent-git-auth"},{"kind":"code","literal":"{\n  \"access_token\": \"string\",\n  \"password\": \"string\",\n  \"token_extra\": {},\n  \"type\": \"string\",\n  \"url\": \"string\",\n  \"username\": \"string\"\n}","chunkId":"reference/api/agents#removed-get-workspace-agent-git-auth"},{"kind":"code","literal":"GET /api/v2/workspaceagents/me/gitauth","chunkId":"reference/api/agents#removed-get-workspace-agent-git-auth"},{"kind":"code","literal":"match","chunkId":"reference/api/agents#removed-get-workspace-agent-git-auth"},{"kind":"code","literal":"id","chunkId":"reference/api/agents#removed-get-workspace-agent-git-auth"},{"kind":"code","literal":"listen","chunkId":"reference/api/agents#removed-get-workspace-agent-git-auth"},{"kind":"value","literal":"section-6","chunkId":"reference/api/agents#removed-get-workspace-agent-git-auth"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/agents#removed-get-workspace-agent-git-auth"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/agents#removed-get-workspace-agent-git-auth"},{"kind":"value","literal":"agentsdk.ExternalAuthResponse","chunkId":"reference/api/agents#removed-get-workspace-agent-git-auth"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/agents#removed-get-workspace-agent-git-auth"}]
sources: [{"chunkId":"reference/api/agents#removed-get-workspace-agent-git-auth","url":"/docs/reference/api/agents#removed-get-workspace-agent-git-auth","anchor":"removed-get-workspace-agent-git-auth"}]
---

Documents a removed endpoint that retrieved git authentication credentials for a workspace agent, superseded by the external-auth endpoint.
