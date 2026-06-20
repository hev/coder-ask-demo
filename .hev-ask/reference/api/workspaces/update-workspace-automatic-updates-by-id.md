---
id: "reference/api/workspaces#update-workspace-automatic-updates-by-id"
title: "Workspaces"
heading: "Update workspace automatic updates by ID"
group: "Reference"
order: 2013
url: "/docs/reference/api/workspaces#update-workspace-automatic-updates-by-id"
anchor: "update-workspace-automatic-updates-by-id"
terms: ["update","workspace","automatic","updates","sets","whether","automatically","template","active","version","example","request","curl","http","coder","server","8080","workspaces","autoupdates","content","type","application","json","session","token","always","body","section","codersdk","updateworkspaceautomaticupdatesrequest","tools","ietf","code","samples","apikey","parameter","automaticupdates","parameters","name","required"]
hash: "24bfe05af1f0c707d524839cde9269f8109a6dfbdcc54700d7b9ae9d17094bb6"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/workspaces/{workspace}/autoupdates \\\n  -H 'Content-Type: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#update-workspace-automatic-updates-by-id"},{"kind":"code","literal":"{\n  \"automatic_updates\": \"always\"\n}","chunkId":"reference/api/workspaces#update-workspace-automatic-updates-by-id"},{"kind":"code","literal":"PUT /api/v2/workspaces/{workspace}/autoupdates","chunkId":"reference/api/workspaces#update-workspace-automatic-updates-by-id"},{"kind":"code","literal":"workspace","chunkId":"reference/api/workspaces#update-workspace-automatic-updates-by-id"},{"kind":"code","literal":"body","chunkId":"reference/api/workspaces#update-workspace-automatic-updates-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#update-workspace-automatic-updates-by-id"},{"kind":"value","literal":"codersdk.UpdateWorkspaceAutomaticUpdatesRequest","chunkId":"reference/api/workspaces#update-workspace-automatic-updates-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#update-workspace-automatic-updates-by-id"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/workspaces#update-workspace-automatic-updates-by-id"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/workspaces#update-workspace-automatic-updates-by-id"}]
sources: [{"chunkId":"reference/api/workspaces#update-workspace-automatic-updates-by-id","url":"/docs/reference/api/workspaces#update-workspace-automatic-updates-by-id","anchor":"update-workspace-automatic-updates-by-id"}]
---

Sets whether a workspace automatically updates to the template's active version.
