---
id: "reference/api/workspaces#create-user-workspace"
title: "Workspaces"
heading: "Create user workspace"
group: "Reference"
order: 1999
url: "/docs/reference/api/workspaces#create-user-workspace"
anchor: "create-user-workspace"
terms: ["create","user","workspace","creates","chosen","template","version","example","request","curl","post","http","coder","server","8080","users","workspaces","content","type","application","json","accept","session","token","automatic","updates","always","autostart","schedule","string","name","rich","parameter","values","value","c6d67e98","83ea","49f0","8812","e4abae2b68bc"]
hash: "7470c5fd54416175a4108c62c42c0461e16931003cb801f34d0051c537e99787"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/users/{user}/workspaces \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#create-user-workspace"},{"kind":"code","literal":"{\n  \"automatic_updates\": \"always\",\n  \"autostart_schedule\": \"string\",\n  \"name\": \"string\",\n  \"rich_parameter_values\": [\n    {\n      \"name\": \"string\",\n      \"value\": \"string\"\n    }\n  ],\n  \"template_id\": \"c6d67e98-83ea-49f0-8812-e4abae2b68bc\",\n  \"template_version_id\": \"0ba39c92-1f1b-4c32-aa3e-9925d7713eb1\",\n  \"template_version_preset_id\": \"512a53a7-30da-446e-a1fc-713c630baff1\",\n  \"ttl_ms\": 0\n}","chunkId":"reference/api/workspaces#create-user-workspace"},{"kind":"code","literal":"POST /api/v2/users/{user}/workspaces","chunkId":"reference/api/workspaces#create-user-workspace"},{"kind":"code","literal":"user","chunkId":"reference/api/workspaces#create-user-workspace"},{"kind":"code","literal":"body","chunkId":"reference/api/workspaces#create-user-workspace"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#create-user-workspace"},{"kind":"value","literal":"codersdk.CreateWorkspaceRequest","chunkId":"reference/api/workspaces#create-user-workspace"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#create-user-workspace"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/workspaces#create-user-workspace"},{"kind":"value","literal":"codersdk.Workspace","chunkId":"reference/api/workspaces#create-user-workspace"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/workspaces#create-user-workspace"}]
sources: [{"chunkId":"reference/api/workspaces#create-user-workspace","url":"/docs/reference/api/workspaces#create-user-workspace","anchor":"create-user-workspace"}]
---

Creates a workspace for a user from a chosen template version.
