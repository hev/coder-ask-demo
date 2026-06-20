---
id: "reference/api/builds#create-workspace-build"
title: "Builds"
heading: "Create workspace build"
group: "Reference"
order: 1176
url: "/docs/reference/api/builds#create-workspace-build"
anchor: "create-workspace-build"
terms: ["create","workspace","build","starts","specifying","transition","start","stop","delete","template","version","rich","parameter","values","options","like","orphan","returns","created","provisioner","resources","example","request","curl","post","http","coder","server","8080","workspaces","builds","content","type","application","json","accept","session","token","true","level"]
hash: "d10b9c2bc0b1fbbb202e00554fecfbe17e54ea891acbedd480425bc75e1f5836"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/workspaces/{workspace}/builds \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/builds#create-workspace-build"},{"kind":"code","literal":"{\n  \"dry_run\": true,\n  \"log_level\": \"debug\",\n  \"orphan\": true,\n  \"reason\": \"dashboard\",\n  \"rich_parameter_values\": [\n    {\n      \"name\": \"string\",\n      \"value\": \"string\"\n    }\n  ],\n  \"state\": [\n    0\n  ],\n  \"template_version_id\": \"0ba39c92-1f1b-4c32-aa3e-9925d7713eb1\",\n  \"template_version_preset_id\": \"512a53a7-30da-446e-a1fc-713c630baff1\",\n  \"transition\": \"start\"\n}","chunkId":"reference/api/builds#create-workspace-build"},{"kind":"code","literal":"POST /api/v2/workspaces/{workspace}/builds","chunkId":"reference/api/builds#create-workspace-build"},{"kind":"code","literal":"workspace","chunkId":"reference/api/builds#create-workspace-build"},{"kind":"code","literal":"body","chunkId":"reference/api/builds#create-workspace-build"},{"kind":"value","literal":"section-6","chunkId":"reference/api/builds#create-workspace-build"},{"kind":"value","literal":"codersdk.CreateWorkspaceBuildRequest","chunkId":"reference/api/builds#create-workspace-build"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/builds#create-workspace-build"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/builds#create-workspace-build"},{"kind":"value","literal":"codersdk.WorkspaceBuild","chunkId":"reference/api/builds#create-workspace-build"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/builds#create-workspace-build"}]
sources: [{"chunkId":"reference/api/builds#create-workspace-build","url":"/docs/reference/api/builds#create-workspace-build","anchor":"create-workspace-build"}]
---

Starts a new build for a workspace, specifying the transition (start, stop, delete), template version, rich parameter values, and options like dry run or orphan; returns the created build with its provisioner job and resources.
