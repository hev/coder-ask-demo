---
id: "reference/api/enterprise#create-workspace-proxy"
title: "Enterprise"
heading: "Create workspace proxy"
group: "Reference"
order: 1218
url: "/docs/reference/api/enterprise#create-workspace-proxy"
anchor: "create-workspace-proxy"
terms: ["create","workspace","proxy","registers","region","returning","record","including","health","status","hostnames","example","request","curl","post","http","coder","server","8080","workspaceproxies","content","type","application","json","accept","session","token","display","name","string","icon","body","section","codersdk","createworkspaceproxyrequest","tools","ietf","workspaceproxy","code","samples"]
hash: "9bf5c73a8cb12ad2b01bb59301586d0cc1856324437faf62cc53ec5aff218a4e"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/workspaceproxies \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#create-workspace-proxy"},{"kind":"code","literal":"{\n  \"display_name\": \"string\",\n  \"icon\": \"string\",\n  \"name\": \"string\"\n}","chunkId":"reference/api/enterprise#create-workspace-proxy"},{"kind":"code","literal":"POST /api/v2/workspaceproxies","chunkId":"reference/api/enterprise#create-workspace-proxy"},{"kind":"code","literal":"body","chunkId":"reference/api/enterprise#create-workspace-proxy"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#create-workspace-proxy"},{"kind":"value","literal":"codersdk.CreateWorkspaceProxyRequest","chunkId":"reference/api/enterprise#create-workspace-proxy"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#create-workspace-proxy"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/enterprise#create-workspace-proxy"},{"kind":"value","literal":"codersdk.WorkspaceProxy","chunkId":"reference/api/enterprise#create-workspace-proxy"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/enterprise#create-workspace-proxy"}]
sources: [{"chunkId":"reference/api/enterprise#create-workspace-proxy","url":"/docs/reference/api/enterprise#create-workspace-proxy","anchor":"create-workspace-proxy"}]
---

Registers a new workspace proxy region, returning the proxy record including its health status and hostnames.
