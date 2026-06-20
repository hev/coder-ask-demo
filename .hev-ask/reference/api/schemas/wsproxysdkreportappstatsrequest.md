---
id: "reference/api/schemas#wsproxysdkreportappstatsrequest"
title: "Schemas"
heading: "wsproxysdk.ReportAppStatsRequest"
group: "Reference"
order: 1902
url: "/docs/reference/api/schemas#wsproxysdkreportappstatsrequest"
anchor: "wsproxysdkreportappstatsrequest"
terms: ["wsproxysdk","reportappstatsrequest","request","body","report","stats","operation","workspace","proxy","access","method","path","agent","string","requests","session","ended","started","slug","port","user","workspaceapps","statsreport","accessmethod","agentid","sessionendedat","sessionid","sessionstartedat","slugorport","userid","workspaceid","properties","name","type","required","restrictions","description","array","false"]
hash: "8e6c35eaa8617df288802965c456538a1a6cef14002128543b0e15251004d9d1"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"stats\": [\n    {\n      \"access_method\": \"path\",\n      \"agent_id\": \"string\",\n      \"requests\": 0,\n      \"session_ended_at\": \"string\",\n      \"session_id\": \"string\",\n      \"session_started_at\": \"string\",\n      \"slug_or_port\": \"string\",\n      \"user_id\": \"string\",\n      \"workspace_id\": \"string\"\n    }\n  ]\n}","chunkId":"reference/api/schemas#wsproxysdkreportappstatsrequest"},{"kind":"code","literal":"stats","chunkId":"reference/api/schemas#wsproxysdkreportappstatsrequest"},{"kind":"value","literal":"wsproxysdk.ReportAppStatsRequest","chunkId":"reference/api/schemas#wsproxysdkreportappstatsrequest"},{"kind":"value","literal":"workspaceapps.StatsReport","chunkId":"reference/api/schemas#wsproxysdkreportappstatsrequest"}]
sources: [{"chunkId":"reference/api/schemas#wsproxysdkreportappstatsrequest","url":"/docs/reference/api/schemas#wsproxysdkreportappstatsrequest","anchor":"wsproxysdkreportappstatsrequest"}]
---

Request body for the report app stats operation in the workspace-proxy SDK.
