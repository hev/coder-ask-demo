---
id: "reference/api/agents#get-workspace-agent-git-ssh-key"
title: "Agents"
heading: "Get workspace agent Git SSH key"
group: "Reference"
order: 1137
url: "/docs/reference/api/agents#get-workspace-agent-git-ssh-key"
anchor: "get-workspace-agent-git-ssh-key"
terms: ["workspace","agent","documents","endpoint","returns","pair","calling","example","request","curl","http","coder","server","8080","workspaceagents","gitsshkey","accept","application","json","session","token","private","string","public","section","tools","ietf","agentsdk","code","samples","apikey","responses","response","privatekey","publickey","status","meaning","description","schema","perform"]
hash: "2071ee7af616e4c08dba1be2aec3829d27211adebccc492fa10f6d7a96e83a53"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaceagents/me/gitsshkey \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/agents#get-workspace-agent-git-ssh-key"},{"kind":"code","literal":"{\n  \"private_key\": \"string\",\n  \"public_key\": \"string\"\n}","chunkId":"reference/api/agents#get-workspace-agent-git-ssh-key"},{"kind":"code","literal":"GET /api/v2/workspaceagents/me/gitsshkey","chunkId":"reference/api/agents#get-workspace-agent-git-ssh-key"},{"kind":"value","literal":"section-6","chunkId":"reference/api/agents#get-workspace-agent-git-ssh-key"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/agents#get-workspace-agent-git-ssh-key"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/agents#get-workspace-agent-git-ssh-key"},{"kind":"value","literal":"agentsdk.GitSSHKey","chunkId":"reference/api/agents#get-workspace-agent-git-ssh-key"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/agents#get-workspace-agent-git-ssh-key"}]
sources: [{"chunkId":"reference/api/agents#get-workspace-agent-git-ssh-key","url":"/docs/reference/api/agents#get-workspace-agent-git-ssh-key","anchor":"get-workspace-agent-git-ssh-key"}]
---

Documents the endpoint that returns the Git SSH key pair for the calling workspace agent.
