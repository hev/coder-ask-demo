---
id: "reference/api/agents#get-workspace-agent-external-auth"
title: "Agents"
heading: "Get workspace agent external auth"
group: "Reference"
order: 1136
url: "/docs/reference/api/agents#get-workspace-agent-external-auth"
anchor: "get-workspace-agent-external-auth"
terms: ["workspace","agent","external","auth","documents","endpoint","retrieves","authentication","credentials","configured","provider","optionally","waiting","token","issued","example","request","curl","http","coder","server","8080","workspaceagents","match","string","accept","application","json","session","access","password","extra","type","username","listen","section","tools","ietf","agentsdk","externalauthresponse"]
hash: "5c3cca4c114f3368e3187b81c973b24691ed6940d5de23d8675ca5a04e3e0c5f"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaceagents/me/external-auth?match=string\u0026id=string \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/agents#get-workspace-agent-external-auth"},{"kind":"code","literal":"{\n  \"access_token\": \"string\",\n  \"password\": \"string\",\n  \"token_extra\": {},\n  \"type\": \"string\",\n  \"url\": \"string\",\n  \"username\": \"string\"\n}","chunkId":"reference/api/agents#get-workspace-agent-external-auth"},{"kind":"code","literal":"GET /api/v2/workspaceagents/me/external-auth","chunkId":"reference/api/agents#get-workspace-agent-external-auth"},{"kind":"code","literal":"match","chunkId":"reference/api/agents#get-workspace-agent-external-auth"},{"kind":"code","literal":"id","chunkId":"reference/api/agents#get-workspace-agent-external-auth"},{"kind":"code","literal":"listen","chunkId":"reference/api/agents#get-workspace-agent-external-auth"},{"kind":"value","literal":"section-6","chunkId":"reference/api/agents#get-workspace-agent-external-auth"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/agents#get-workspace-agent-external-auth"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/agents#get-workspace-agent-external-auth"},{"kind":"value","literal":"agentsdk.ExternalAuthResponse","chunkId":"reference/api/agents#get-workspace-agent-external-auth"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/agents#get-workspace-agent-external-auth"}]
sources: [{"chunkId":"reference/api/agents#get-workspace-agent-external-auth","url":"/docs/reference/api/agents#get-workspace-agent-external-auth","anchor":"get-workspace-agent-external-auth"}]
---

Documents the endpoint that retrieves external authentication credentials for a workspace agent from a configured provider, optionally waiting for a new token to be issued.
