---
id: "reference/api/workspaces#unfavorite-workspace-by-id"
title: "Workspaces"
heading: "Unfavorite workspace by ID"
group: "Reference"
order: 2011
url: "/docs/reference/api/workspaces#unfavorite-workspace-by-id"
anchor: "unfavorite-workspace-by-id"
terms: ["unfavorite","workspace","removes","user","favorites","example","request","curl","delete","http","coder","server","8080","workspaces","favorite","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","string","uuid","true","responses","status","meaning","schema","content","perform","operation","must"]
hash: "71c5cd521807e404282652ad11c232dc520826eb01cf151e6a6bf42e215a66c5"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/workspaces/{workspace}/favorite \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#unfavorite-workspace-by-id"},{"kind":"code","literal":"DELETE /api/v2/workspaces/{workspace}/favorite","chunkId":"reference/api/workspaces#unfavorite-workspace-by-id"},{"kind":"code","literal":"workspace","chunkId":"reference/api/workspaces#unfavorite-workspace-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#unfavorite-workspace-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#unfavorite-workspace-by-id"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/workspaces#unfavorite-workspace-by-id"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/workspaces#unfavorite-workspace-by-id"}]
sources: [{"chunkId":"reference/api/workspaces#unfavorite-workspace-by-id","url":"/docs/reference/api/workspaces#unfavorite-workspace-by-id","anchor":"unfavorite-workspace-by-id"}]
---

Removes a workspace from the user's favorites.
