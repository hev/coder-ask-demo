---
id: "reference/api/templates#get-template-examples"
title: "Templates"
heading: "Get template examples"
group: "Reference"
order: 1937
url: "/docs/reference/api/templates#get-template-examples"
anchor: "get-template-examples"
terms: ["template","examples","returns","built","starter","example","request","curl","http","coder","server","8080","templates","accept","application","json","session","token","description","string","icon","497f6eca","6276","4993","bfeb","53cbbbba6f08","markdown","name","tags","array","item","section","tools","ietf","codersdk","templateexample","code","samples","apikey","responses"]
hash: "59719089afc1cba6967acbebedbb41970793db9721f233130372feff1e13d35d"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/templates/examples \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/templates#get-template-examples"},{"kind":"code","literal":"[\n  {\n    \"description\": \"string\",\n    \"icon\": \"string\",\n    \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n    \"markdown\": \"string\",\n    \"name\": \"string\",\n    \"tags\": [\n      \"string\"\n    ],\n    \"url\": \"string\"\n  }\n]","chunkId":"reference/api/templates#get-template-examples"},{"kind":"code","literal":"GET /api/v2/templates/examples","chunkId":"reference/api/templates#get-template-examples"},{"kind":"code","literal":"[array item]","chunkId":"reference/api/templates#get-template-examples"},{"kind":"code","literal":"» description","chunkId":"reference/api/templates#get-template-examples"},{"kind":"code","literal":"» icon","chunkId":"reference/api/templates#get-template-examples"},{"kind":"code","literal":"» id","chunkId":"reference/api/templates#get-template-examples"},{"kind":"code","literal":"» markdown","chunkId":"reference/api/templates#get-template-examples"},{"kind":"code","literal":"» name","chunkId":"reference/api/templates#get-template-examples"},{"kind":"code","literal":"» tags","chunkId":"reference/api/templates#get-template-examples"},{"kind":"code","literal":"» url","chunkId":"reference/api/templates#get-template-examples"},{"kind":"value","literal":"section-6","chunkId":"reference/api/templates#get-template-examples"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/templates#get-template-examples"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/templates#get-template-examples"},{"kind":"value","literal":"codersdk.TemplateExample","chunkId":"reference/api/templates#get-template-examples"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/templates#get-template-examples"}]
sources: [{"chunkId":"reference/api/templates#get-template-examples","url":"/docs/reference/api/templates#get-template-examples","anchor":"get-template-examples"}]
---

Returns the built-in starter template examples.
