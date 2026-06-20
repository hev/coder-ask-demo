---
id: "reference/api/schemas#workspacesdkconnectionwatchevent"
title: "Schemas"
heading: "workspacesdk.ConnectionWatchEvent"
group: "Reference"
order: 1894
url: "/docs/reference/api/schemas#workspacesdkconnectionwatchevent"
anchor: "workspacesdkconnectionwatchevent"
terms: ["workspacesdk","connectionwatchevent","event","object","describing","connection","watch","workspace","agent","update","497f6eca","6276","4993","bfeb","53cbbbba6f08","lifecycle","created","build","status","pending","transition","start","error","code","details","string","message","retryable","true","agentupdate","buildupdate","watcherror","jobstatus","properties","name","type","required","restrictions","description","false"]
hash: "7e2013cf596e93cae040f4a7e4ea876361644359c25ecaf631cd83f774a137bc"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"agent_update\": {\n    \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n    \"lifecycle\": \"created\"\n  },\n  \"build_update\": {\n    \"job_status\": \"pending\",\n    \"transition\": \"start\"\n  },\n  \"error\": {\n    \"code\": 0,\n    \"details\": \"string\",\n    \"message\": \"string\",\n    \"retryable\": true\n  }\n}","chunkId":"reference/api/schemas#workspacesdkconnectionwatchevent"},{"kind":"code","literal":"agent_update","chunkId":"reference/api/schemas#workspacesdkconnectionwatchevent"},{"kind":"code","literal":"build_update","chunkId":"reference/api/schemas#workspacesdkconnectionwatchevent"},{"kind":"code","literal":"error","chunkId":"reference/api/schemas#workspacesdkconnectionwatchevent"},{"kind":"value","literal":"workspacesdk.ConnectionWatchEvent","chunkId":"reference/api/schemas#workspacesdkconnectionwatchevent"},{"kind":"value","literal":"workspacesdk.AgentUpdate","chunkId":"reference/api/schemas#workspacesdkconnectionwatchevent"},{"kind":"value","literal":"workspacesdk.BuildUpdate","chunkId":"reference/api/schemas#workspacesdkconnectionwatchevent"},{"kind":"value","literal":"workspacesdk.WatchError","chunkId":"reference/api/schemas#workspacesdkconnectionwatchevent"}]
sources: [{"chunkId":"reference/api/schemas#workspacesdkconnectionwatchevent","url":"/docs/reference/api/schemas#workspacesdkconnectionwatchevent","anchor":"workspacesdkconnectionwatchevent"}]
---

Event object describing a connection watch event in the workspace SDK.
