---
id: "reference/api/insights#get-deployment-daus"
title: "Insights"
heading: "Get deployment DAUs"
group: "Reference"
order: 1321
url: "/docs/reference/api/insights#get-deployment-daus"
anchor: "get-deployment-daus"
terms: ["deployment","daus","returns","daily","active","user","counts","adjusted","timezone","offset","example","request","curl","http","coder","server","8080","insights","accept","application","json","session","token","entries","amount","date","string","hour","section","tools","ietf","codersdk","dausresponse","code","samples","tzoffset","apikey","parameters","name","type"]
hash: "92c9eef59e6522ec1875708ac2bf0276a723992ceb9ac20b41f661f133105fea"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/insights/daus?tz_offset=0 \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/insights#get-deployment-daus"},{"kind":"code","literal":"{\n  \"entries\": [\n    {\n      \"amount\": 0,\n      \"date\": \"string\"\n    }\n  ],\n  \"tz_hour_offset\": 0\n}","chunkId":"reference/api/insights#get-deployment-daus"},{"kind":"code","literal":"GET /api/v2/insights/daus","chunkId":"reference/api/insights#get-deployment-daus"},{"kind":"code","literal":"tz_offset","chunkId":"reference/api/insights#get-deployment-daus"},{"kind":"value","literal":"section-6","chunkId":"reference/api/insights#get-deployment-daus"},{"kind":"value","literal":"e.g","chunkId":"reference/api/insights#get-deployment-daus"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/insights#get-deployment-daus"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/insights#get-deployment-daus"},{"kind":"value","literal":"codersdk.DAUsResponse","chunkId":"reference/api/insights#get-deployment-daus"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/insights#get-deployment-daus"}]
sources: [{"chunkId":"reference/api/insights#get-deployment-daus","url":"/docs/reference/api/insights#get-deployment-daus","anchor":"get-deployment-daus"}]
---

Returns daily active user counts for the deployment, adjusted by a timezone offset.
