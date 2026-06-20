---
id: "reference/api/builds#get-provisioner-state-for-workspace-build"
title: "Builds"
heading: "Get provisioner state for workspace build"
group: "Reference"
order: 1178
url: "/docs/reference/api/builds#get-provisioner-state-for-workspace-build"
anchor: "get-provisioner-state-for-workspace-build"
terms: ["provisioner","state","workspace","build","returns","identified","along","including","resources","agents","example","request","curl","http","coder","server","8080","workspacebuilds","workspacebuild","accept","application","json","session","token","section","tools","ietf","codersdk","code","samples","apikey","parameters","name","type","required","description","path","string","true","responses"]
hash: "1902b0ba0593c989df75ea7d504931e67331ff59fbc3835193f48b27f093720e"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspacebuilds/{workspacebuild}/state \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/builds#get-provisioner-state-for-workspace-build"},{"kind":"code","literal":"GET /api/v2/workspacebuilds/{workspacebuild}/state","chunkId":"reference/api/builds#get-provisioner-state-for-workspace-build"},{"kind":"code","literal":"workspacebuild","chunkId":"reference/api/builds#get-provisioner-state-for-workspace-build"},{"kind":"value","literal":"section-6","chunkId":"reference/api/builds#get-provisioner-state-for-workspace-build"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/builds#get-provisioner-state-for-workspace-build"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/builds#get-provisioner-state-for-workspace-build"},{"kind":"value","literal":"codersdk.WorkspaceBuild","chunkId":"reference/api/builds#get-provisioner-state-for-workspace-build"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/builds#get-provisioner-state-for-workspace-build"}]
sources: [{"chunkId":"reference/api/builds#get-provisioner-state-for-workspace-build","url":"/docs/reference/api/builds#get-provisioner-state-for-workspace-build","anchor":"get-provisioner-state-for-workspace-build"}]
---

Returns the workspace build identified by ID along with its provisioner state, including the provisioner job, resources, and agents.
