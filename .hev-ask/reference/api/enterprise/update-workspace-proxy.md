---
id: "reference/api/enterprise#update-workspace-proxy"
title: "Enterprise"
heading: "Update workspace proxy"
group: "Reference"
order: 1295
url: "/docs/reference/api/enterprise#update-workspace-proxy"
anchor: "update-workspace-proxy"
terms: ["update","workspace","proxy","updates","metadata","regenerate","authentication","token","example","request","curl","patch","http","coder","server","8080","workspaceproxies","workspaceproxy","content","type","application","json","accept","session","display","name","string","icon","497f6eca","6276","4993","bfeb","53cbbbba6f08","true","body","section","codersdk","patchworkspaceproxy","tools","ietf"]
hash: "6ef98196f594e956037a4c0adee874671dbfcb9a288366319d30380104a2ab2c"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/workspaceproxies/{workspaceproxy} \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#update-workspace-proxy"},{"kind":"code","literal":"{\n  \"display_name\": \"string\",\n  \"icon\": \"string\",\n  \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n  \"name\": \"string\",\n  \"regenerate_token\": true\n}","chunkId":"reference/api/enterprise#update-workspace-proxy"},{"kind":"code","literal":"PATCH /api/v2/workspaceproxies/{workspaceproxy}","chunkId":"reference/api/enterprise#update-workspace-proxy"},{"kind":"code","literal":"workspaceproxy","chunkId":"reference/api/enterprise#update-workspace-proxy"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#update-workspace-proxy"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#update-workspace-proxy"},{"kind":"value","literal":"codersdk.PatchWorkspaceProxy","chunkId":"reference/api/enterprise#update-workspace-proxy"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#update-workspace-proxy"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#update-workspace-proxy"},{"kind":"value","literal":"codersdk.WorkspaceProxy","chunkId":"reference/api/enterprise#update-workspace-proxy"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#update-workspace-proxy"}]
sources: [{"chunkId":"reference/api/enterprise#update-workspace-proxy","url":"/docs/reference/api/enterprise#update-workspace-proxy","anchor":"update-workspace-proxy"}]
---

Updates a workspace proxy's metadata and can regenerate its authentication token.
