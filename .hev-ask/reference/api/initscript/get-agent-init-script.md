---
id: "reference/api/initscript#get-agent-init-script"
title: "InitScript"
heading: "Get agent init script"
group: "Reference"
order: 1319
url: "/docs/reference/api/initscript#get-agent-init-script"
anchor: "get-agent-init-script"
terms: ["agent","init","script","returns","initialization","given","operating","system","architecture","endpoint","requires","authentication","example","request","curl","http","coder","server","8080","arch","section","tools","ietf","code","samples","parameters","name","type","required","description","path","string","true","responses","status","meaning","schema","success"]
hash: "a0f459b5abbeca5174434d9646665b45dc4bac69c46289aa9b84a1d668fe58c2"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/init-script/{os}/{arch}","chunkId":"reference/api/initscript#get-agent-init-script"},{"kind":"code","literal":"GET /api/v2/init-script/{os}/{arch}","chunkId":"reference/api/initscript#get-agent-init-script"},{"kind":"code","literal":"os","chunkId":"reference/api/initscript#get-agent-init-script"},{"kind":"code","literal":"arch","chunkId":"reference/api/initscript#get-agent-init-script"},{"kind":"value","literal":"section-6","chunkId":"reference/api/initscript#get-agent-init-script"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/initscript#get-agent-init-script"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/initscript#get-agent-init-script"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/initscript#get-agent-init-script"}]
sources: [{"chunkId":"reference/api/initscript#get-agent-init-script","url":"/docs/reference/api/initscript#get-agent-init-script","anchor":"get-agent-init-script"}]
---

Returns the agent initialization script for a given operating system and architecture; this endpoint requires no authentication.
