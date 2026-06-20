---
id: "reference/api/agents#authenticate-agent-on-google-cloud-instance"
title: "Agents"
heading: "Authenticate agent on Google Cloud instance"
group: "Reference"
order: 1127
url: "/docs/reference/api/agents#authenticate-agent-on-google-cloud-instance"
anchor: "authenticate-agent-on-google-cloud-instance"
terms: ["authenticate","agent","google","cloud","instance","documents","endpoint","authenticates","workspace","identity","token","returning","session","optional","name","disambiguate","multiple","agents","example","request","curl","post","http","coder","server","8080","workspaceagents","content","type","application","json","accept","string","body","section","agentsdk","googleinstanceidentitytoken","tools","ietf","authenticateresponse"]
hash: "9defd5b9cdcf3fd7aa892e721f87eff75cf0131cec47a4e1dda732f0ca2ae640"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/workspaceagents/google-instance-identity \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/agents#authenticate-agent-on-google-cloud-instance"},{"kind":"code","literal":"{\n  \"agent_name\": \"string\",\n  \"json_web_token\": \"string\"\n}","chunkId":"reference/api/agents#authenticate-agent-on-google-cloud-instance"},{"kind":"code","literal":"{\n  \"session_token\": \"string\"\n}","chunkId":"reference/api/agents#authenticate-agent-on-google-cloud-instance"},{"kind":"code","literal":"POST /api/v2/workspaceagents/google-instance-identity","chunkId":"reference/api/agents#authenticate-agent-on-google-cloud-instance"},{"kind":"code","literal":"body","chunkId":"reference/api/agents#authenticate-agent-on-google-cloud-instance"},{"kind":"value","literal":"section-6","chunkId":"reference/api/agents#authenticate-agent-on-google-cloud-instance"},{"kind":"value","literal":"agentsdk.GoogleInstanceIdentityToken","chunkId":"reference/api/agents#authenticate-agent-on-google-cloud-instance"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/agents#authenticate-agent-on-google-cloud-instance"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/agents#authenticate-agent-on-google-cloud-instance"},{"kind":"value","literal":"agentsdk.AuthenticateResponse","chunkId":"reference/api/agents#authenticate-agent-on-google-cloud-instance"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/agents#authenticate-agent-on-google-cloud-instance"}]
sources: [{"chunkId":"reference/api/agents#authenticate-agent-on-google-cloud-instance","url":"/docs/reference/api/agents#authenticate-agent-on-google-cloud-instance","anchor":"authenticate-agent-on-google-cloud-instance"}]
---

Documents the endpoint that authenticates a workspace agent using a Google Cloud instance identity token, returning a session token, with an optional agent name to disambiguate multiple agents on one instance.
