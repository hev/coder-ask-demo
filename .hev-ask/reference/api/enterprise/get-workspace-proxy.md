---
id: "reference/api/enterprise#get-workspace-proxy"
title: "Enterprise"
heading: "Get workspace proxy"
group: "Reference"
order: 1257
url: "/docs/reference/api/enterprise#get-workspace-proxy"
anchor: "get-workspace-proxy"
terms: ["workspace","proxy","fetches","single","name","including","health","status","hostnames","example","request","curl","http","coder","server","8080","workspaceproxies","workspaceproxy","accept","application","json","session","token","section","tools","ietf","codersdk","code","samples","apikey","parameters","type","required","description","path","string","uuid","true","responses","response"]
hash: "2a852d55fb71d5f01269e9e176045c56b4f0ef8a8e2618e8326977f9cf4473a3"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaceproxies/{workspaceproxy} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-workspace-proxy"},{"kind":"code","literal":"GET /api/v2/workspaceproxies/{workspaceproxy}","chunkId":"reference/api/enterprise#get-workspace-proxy"},{"kind":"code","literal":"workspaceproxy","chunkId":"reference/api/enterprise#get-workspace-proxy"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-workspace-proxy"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-workspace-proxy"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-workspace-proxy"},{"kind":"value","literal":"codersdk.WorkspaceProxy","chunkId":"reference/api/enterprise#get-workspace-proxy"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-workspace-proxy"}]
sources: [{"chunkId":"reference/api/enterprise#get-workspace-proxy","url":"/docs/reference/api/enterprise#get-workspace-proxy","anchor":"get-workspace-proxy"}]
---

Fetches a single workspace proxy by ID or name, including its health status and hostnames.
