---
id: "reference/api/workspaces#workspace-agent-connection-watch"
title: "Workspaces"
heading: "Workspace Agent Connection Watch"
group: "Reference"
order: 2020
url: "/docs/reference/api/workspaces#workspace-agent-connection-watch"
anchor: "workspace-agent-connection-watch"
terms: ["workspace","agent","connection","watch","streams","live","updates","about","status","example","request","curl","http","coder","server","8080","workspaces","accept","application","json","session","token","update","497f6eca","6276","4993","bfeb","53cbbbba6f08","lifecycle","created","build","pending","transition","start","error","code","details","string","message","retryable"]
hash: "30b7166e76546c9a824b013770452cd24a29c75ae65249c443ce23cc05c875d8"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspaces/{workspace}/agent-connection-watch \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/workspaces#workspace-agent-connection-watch"},{"kind":"code","literal":"{\n  \"agent_update\": {\n    \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n    \"lifecycle\": \"created\"\n  },\n  \"build_update\": {\n    \"job_status\": \"pending\",\n    \"transition\": \"start\"\n  },\n  \"error\": {\n    \"code\": 0,\n    \"details\": \"string\",\n    \"message\": \"string\",\n    \"retryable\": true\n  }\n}","chunkId":"reference/api/workspaces#workspace-agent-connection-watch"},{"kind":"code","literal":"GET /api/v2/workspaces/{workspace}/agent-connection-watch","chunkId":"reference/api/workspaces#workspace-agent-connection-watch"},{"kind":"code","literal":"workspace","chunkId":"reference/api/workspaces#workspace-agent-connection-watch"},{"kind":"value","literal":"section-6","chunkId":"reference/api/workspaces#workspace-agent-connection-watch"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/workspaces#workspace-agent-connection-watch"},{"kind":"value","literal":"section-6.2.2","chunkId":"reference/api/workspaces#workspace-agent-connection-watch"},{"kind":"value","literal":"workspacesdk.ConnectionWatchEvent","chunkId":"reference/api/workspaces#workspace-agent-connection-watch"},{"kind":"value","literal":"6.2.2","chunkId":"reference/api/workspaces#workspace-agent-connection-watch"}]
sources: [{"chunkId":"reference/api/workspaces#workspace-agent-connection-watch","url":"/docs/reference/api/workspaces#workspace-agent-connection-watch","anchor":"workspace-agent-connection-watch"}]
---

Streams live updates about a workspace agent's connection status.
