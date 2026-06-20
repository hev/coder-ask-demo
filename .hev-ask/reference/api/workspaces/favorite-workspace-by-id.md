---
id: "reference/api/workspaces#favorite-workspace-by-id"
title: "Workspaces"
heading: "Favorite workspace by ID"
group: "Reference"
order: 2002
url: "/docs/reference/api/workspaces#favorite-workspace-by-id"
anchor: "favorite-workspace-by-id"
terms: ["favorite","workspace","marks","user","example","request","curl","http","coder","server","8080","workspaces","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","string","uuid","true","responses","status","meaning","schema","content","perform","operation","must","authenticated","learn","more"]
hash: "2b938ebe4cb902f79b9ca61b56f1ce49d03f98c2a2e02982fc8e37551961ac92"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/workspaces/{workspace}/favorite \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#favorite-workspace-by-id"},{"kind":"code","literal":"PUT /api/v2/workspaces/{workspace}/favorite","chunkId":"reference/api/workspaces#favorite-workspace-by-id"},{"kind":"code","literal":"workspace","chunkId":"reference/api/workspaces#favorite-workspace-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#favorite-workspace-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#favorite-workspace-by-id"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/workspaces#favorite-workspace-by-id"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/workspaces#favorite-workspace-by-id"}]
sources: [{"chunkId":"reference/api/workspaces#favorite-workspace-by-id","url":"/docs/reference/api/workspaces#favorite-workspace-by-id","anchor":"favorite-workspace-by-id"}]
---

Marks a workspace as a favorite for the user.
