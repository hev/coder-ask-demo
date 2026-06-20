---
id: "reference/api/enterprise#get-workspace-quota-by-user-deprecated"
title: "Enterprise"
heading: "Get workspace quota by user deprecated"
group: "Reference"
order: 1259
url: "/docs/reference/api/enterprise#get-workspace-quota-by-user-deprecated"
anchor: "get-workspace-quota-by-user-deprecated"
terms: ["workspace","quota","user","deprecated","endpoint","returning","budget","consumed","credits","without","organization","scope","example","request","curl","http","coder","server","8080","accept","application","json","session","token","section","tools","ietf","codersdk","workspacequota","code","samples","apikey","parameters","name","type","required","description","path","string","true"]
hash: "dd6da9899e5093edcea9d0746eeda72cb37f2d1d7ee8dd096c4c0f814b7bb75d"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/workspace-quota/{user} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-workspace-quota-by-user-deprecated"},{"kind":"code","literal":"{\n  \"budget\": 0,\n  \"credits_consumed\": 0\n}","chunkId":"reference/api/enterprise#get-workspace-quota-by-user-deprecated"},{"kind":"code","literal":"GET /api/v2/workspace-quota/{user}","chunkId":"reference/api/enterprise#get-workspace-quota-by-user-deprecated"},{"kind":"code","literal":"user","chunkId":"reference/api/enterprise#get-workspace-quota-by-user-deprecated"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-workspace-quota-by-user-deprecated"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-workspace-quota-by-user-deprecated"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-workspace-quota-by-user-deprecated"},{"kind":"value","literal":"codersdk.WorkspaceQuota","chunkId":"reference/api/enterprise#get-workspace-quota-by-user-deprecated"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-workspace-quota-by-user-deprecated"}]
sources: [{"chunkId":"reference/api/enterprise#get-workspace-quota-by-user-deprecated","url":"/docs/reference/api/enterprise#get-workspace-quota-by-user-deprecated","anchor":"get-workspace-quota-by-user-deprecated"}]
---

Deprecated endpoint returning a user's workspace quota budget and consumed credits without an organization scope.
