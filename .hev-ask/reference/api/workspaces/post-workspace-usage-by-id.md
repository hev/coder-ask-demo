---
id: "reference/api/workspaces#post-workspace-usage-by-id"
title: "Workspaces"
heading: "Post Workspace Usage by ID"
group: "Reference"
order: 2009
url: "/docs/reference/api/workspaces#post-workspace-usage-by-id"
anchor: "post-workspace-usage-by-id"
terms: ["post","workspace","usage","reports","activity","bump","auto","stop","deadline","example","request","curl","http","coder","server","8080","workspaces","content","type","application","json","session","token","agent","2b1e3b65","2c04","4fa2","a2d7","467901e98978","name","vscode","body","section","codersdk","postworkspaceusagerequest","tools","ietf","code","samples","apikey"]
hash: "da94305fe9419d5e30275ed31c89909c486ddeb52e11b3a645186616e76136c4"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/workspaces/{workspace}/usage \\\n  -H 'Content-Type: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#post-workspace-usage-by-id"},{"kind":"code","literal":"{\n  \"agent_id\": \"2b1e3b65-2c04-4fa2-a2d7-467901e98978\",\n  \"app_name\": \"vscode\"\n}","chunkId":"reference/api/workspaces#post-workspace-usage-by-id"},{"kind":"code","literal":"POST /api/v2/workspaces/{workspace}/usage","chunkId":"reference/api/workspaces#post-workspace-usage-by-id"},{"kind":"code","literal":"workspace","chunkId":"reference/api/workspaces#post-workspace-usage-by-id"},{"kind":"code","literal":"body","chunkId":"reference/api/workspaces#post-workspace-usage-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#post-workspace-usage-by-id"},{"kind":"value","literal":"codersdk.PostWorkspaceUsageRequest","chunkId":"reference/api/workspaces#post-workspace-usage-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#post-workspace-usage-by-id"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/workspaces#post-workspace-usage-by-id"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/workspaces#post-workspace-usage-by-id"}]
sources: [{"chunkId":"reference/api/workspaces#post-workspace-usage-by-id","url":"/docs/reference/api/workspaces#post-workspace-usage-by-id","anchor":"post-workspace-usage-by-id"}]
---

Reports workspace usage activity, which can bump the auto-stop deadline.
