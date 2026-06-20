---
id: "reference/api/workspaces#watch-workspace-by-id-via-websockets"
title: "Workspaces"
heading: "Watch workspace by ID via WebSockets"
group: "Reference"
order: 2019
url: "/docs/reference/api/workspaces#watch-workspace-by-id-via-websockets"
anchor: "watch-workspace-by-id-via-websockets"
terms: ["watch","workspace","websockets","streams","live","state","updates","websocket","connection","example","request","curl","http","coder","server","8080","workspaces","accept","application","json","session","token","data","null","type","ping","section","tools","ietf","codersdk","serversentevent","code","samples","apikey","parameters","name","required","description","path","string"]
hash: "5ede5597a91eb2911bc9e533d338cb1db5ecb8431c02a925aadc639cc43ac215"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaces/{workspace}/watch-ws \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#watch-workspace-by-id-via-websockets"},{"kind":"code","literal":"{\n  \"data\": null,\n  \"type\": \"ping\"\n}","chunkId":"reference/api/workspaces#watch-workspace-by-id-via-websockets"},{"kind":"code","literal":"GET /api/v2/workspaces/{workspace}/watch-ws","chunkId":"reference/api/workspaces#watch-workspace-by-id-via-websockets"},{"kind":"code","literal":"workspace","chunkId":"reference/api/workspaces#watch-workspace-by-id-via-websockets"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#watch-workspace-by-id-via-websockets"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#watch-workspace-by-id-via-websockets"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/workspaces#watch-workspace-by-id-via-websockets"},{"kind":"value","literal":"codersdk.ServerSentEvent","chunkId":"reference/api/workspaces#watch-workspace-by-id-via-websockets"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/workspaces#watch-workspace-by-id-via-websockets"}]
sources: [{"chunkId":"reference/api/workspaces#watch-workspace-by-id-via-websockets","url":"/docs/reference/api/workspaces#watch-workspace-by-id-via-websockets","anchor":"watch-workspace-by-id-via-websockets"}]
---

Streams live workspace state updates over a WebSocket connection by ID.
