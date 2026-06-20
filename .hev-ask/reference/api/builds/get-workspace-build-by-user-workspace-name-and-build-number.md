---
id: "reference/api/builds#get-workspace-build-by-user-workspace-name-and-build-number"
title: "Builds"
heading: "Get workspace build by user, workspace name, and build number"
group: "Reference"
order: 1180
url: "/docs/reference/api/builds#get-workspace-build-by-user-workspace-name-and-build-number"
anchor: "get-workspace-build-by-user-workspace-name-and-build-number"
terms: ["workspace","build","user","name","number","looks","specific","addressed","owner","sequential","rather","example","request","curl","http","coder","server","8080","users","workspacename","builds","buildnumber","accept","application","json","session","token","section","tools","ietf","codersdk","workspacebuild","code","samples","apikey","parameters","type","required","description","path"]
hash: "d24d75507b7280f79e17545421e9e94e5a2c5b1d5a2db2a15b23d26494e325ec"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/{user}/workspace/{workspacename}/builds/{buildnumber} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/builds#get-workspace-build-by-user-workspace-name-and-build-number"},{"kind":"code","literal":"GET /api/v2/users/{user}/workspace/{workspacename}/builds/{buildnumber}","chunkId":"reference/api/builds#get-workspace-build-by-user-workspace-name-and-build-number"},{"kind":"code","literal":"user","chunkId":"reference/api/builds#get-workspace-build-by-user-workspace-name-and-build-number"},{"kind":"code","literal":"workspacename","chunkId":"reference/api/builds#get-workspace-build-by-user-workspace-name-and-build-number"},{"kind":"code","literal":"buildnumber","chunkId":"reference/api/builds#get-workspace-build-by-user-workspace-name-and-build-number"},{"kind":"value","literal":"section-6","chunkId":"reference/api/builds#get-workspace-build-by-user-workspace-name-and-build-number"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/builds#get-workspace-build-by-user-workspace-name-and-build-number"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/builds#get-workspace-build-by-user-workspace-name-and-build-number"},{"kind":"value","literal":"codersdk.WorkspaceBuild","chunkId":"reference/api/builds#get-workspace-build-by-user-workspace-name-and-build-number"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/builds#get-workspace-build-by-user-workspace-name-and-build-number"}]
sources: [{"chunkId":"reference/api/builds#get-workspace-build-by-user-workspace-name-and-build-number","url":"/docs/reference/api/builds#get-workspace-build-by-user-workspace-name-and-build-number","anchor":"get-workspace-build-by-user-workspace-name-and-build-number"}]
---

Looks up a specific workspace build addressed by owner, workspace name, and sequential build number rather than by build ID.
