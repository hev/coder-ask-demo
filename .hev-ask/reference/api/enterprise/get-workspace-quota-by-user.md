---
id: "reference/api/enterprise#get-workspace-quota-by-user"
title: "Enterprise"
heading: "Get workspace quota by user"
group: "Reference"
order: 1258
url: "/docs/reference/api/enterprise#get-workspace-quota-by-user"
anchor: "get-workspace-quota-by-user"
terms: ["workspace","quota","user","returns","within","organization","reporting","budget","credits","consumed","example","request","curl","http","coder","server","8080","organizations","members","accept","application","json","session","token","section","tools","ietf","codersdk","workspacequota","code","samples","apikey","parameters","name","type","required","description","path","string","true"]
hash: "466141e066ee611e2422162df81bf936b77e17f2a3fda22a108c66849e2e2039"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/organizations/{organization}/members/{user}/workspace-quota \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-workspace-quota-by-user"},{"kind":"code","literal":"{\n  \"budget\": 0,\n  \"credits_consumed\": 0\n}","chunkId":"reference/api/enterprise#get-workspace-quota-by-user"},{"kind":"code","literal":"GET /api/v2/organizations/{organization}/members/{user}/workspace-quota","chunkId":"reference/api/enterprise#get-workspace-quota-by-user"},{"kind":"code","literal":"user","chunkId":"reference/api/enterprise#get-workspace-quota-by-user"},{"kind":"code","literal":"organization","chunkId":"reference/api/enterprise#get-workspace-quota-by-user"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-workspace-quota-by-user"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-workspace-quota-by-user"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-workspace-quota-by-user"},{"kind":"value","literal":"codersdk.WorkspaceQuota","chunkId":"reference/api/enterprise#get-workspace-quota-by-user"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-workspace-quota-by-user"}]
sources: [{"chunkId":"reference/api/enterprise#get-workspace-quota-by-user","url":"/docs/reference/api/enterprise#get-workspace-quota-by-user","anchor":"get-workspace-quota-by-user"}]
---

Returns a user's workspace quota within an organization, reporting the budget and credits consumed.
