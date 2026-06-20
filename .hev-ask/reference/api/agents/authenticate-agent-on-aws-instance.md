---
id: "reference/api/agents#authenticate-agent-on-aws-instance"
title: "Agents"
heading: "Authenticate agent on AWS instance"
group: "Reference"
order: 1125
url: "/docs/reference/api/agents#authenticate-agent-on-aws-instance"
anchor: "authenticate-agent-on-aws-instance"
terms: ["authenticate","agent","instance","documents","endpoint","authenticates","workspace","identity","token","returning","session","optional","name","disambiguate","multiple","agents","example","request","curl","post","http","coder","server","8080","workspaceagents","content","type","application","json","accept","string","document","signature","body","section","agentsdk","awsinstanceidentitytoken","tools","ietf","authenticateresponse"]
hash: "32de83f61f01283c785bdbe7026e368de184270d7767bece3d065fe422aec39f"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/workspaceagents/aws-instance-identity \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/agents#authenticate-agent-on-aws-instance"},{"kind":"code","literal":"{\n  \"agent_name\": \"string\",\n  \"document\": \"string\",\n  \"signature\": \"string\"\n}","chunkId":"reference/api/agents#authenticate-agent-on-aws-instance"},{"kind":"code","literal":"{\n  \"session_token\": \"string\"\n}","chunkId":"reference/api/agents#authenticate-agent-on-aws-instance"},{"kind":"code","literal":"POST /api/v2/workspaceagents/aws-instance-identity","chunkId":"reference/api/agents#authenticate-agent-on-aws-instance"},{"kind":"code","literal":"body","chunkId":"reference/api/agents#authenticate-agent-on-aws-instance"},{"kind":"value","literal":"section-6","chunkId":"reference/api/agents#authenticate-agent-on-aws-instance"},{"kind":"value","literal":"agentsdk.AWSInstanceIdentityToken","chunkId":"reference/api/agents#authenticate-agent-on-aws-instance"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/agents#authenticate-agent-on-aws-instance"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/agents#authenticate-agent-on-aws-instance"},{"kind":"value","literal":"agentsdk.AuthenticateResponse","chunkId":"reference/api/agents#authenticate-agent-on-aws-instance"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/agents#authenticate-agent-on-aws-instance"}]
sources: [{"chunkId":"reference/api/agents#authenticate-agent-on-aws-instance","url":"/docs/reference/api/agents#authenticate-agent-on-aws-instance","anchor":"authenticate-agent-on-aws-instance"}]
---

Documents the endpoint that authenticates a workspace agent using an AWS instance identity token, returning a session token, with an optional agent name to disambiguate multiple agents on one instance.
