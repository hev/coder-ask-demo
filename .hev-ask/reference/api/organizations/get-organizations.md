---
id: "reference/api/organizations#get-organizations"
title: "Organizations"
heading: "Get organizations"
group: "Reference"
order: 1356
url: "/docs/reference/api/organizations#get-organizations"
anchor: "get-organizations"
terms: ["organizations","lists","caller","metadata","default","status","example","request","curl","http","coder","server","8080","accept","application","json","session","token","created","2019","24t14","description","string","display","name","icon","497f6eca","6276","4993","bfeb","53cbbbba6f08","true","updated","array","item","section","tools","ietf","codersdk","organization"]
hash: "94151f89f5b643b95cc547c52107aa51518c9435264d4ca59e4151a11e39d320"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/organizations \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/organizations#get-organizations"},{"kind":"code","literal":"[\n  {\n    \"created_at\": \"2019-08-24T14:15:22Z\",\n    \"description\": \"string\",\n    \"display_name\": \"string\",\n    \"icon\": \"string\",\n    \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n    \"is_default\": true,\n    \"name\": \"string\",\n    \"updated_at\": \"2019-08-24T14:15:22Z\"\n  }\n]","chunkId":"reference/api/organizations#get-organizations"},{"kind":"code","literal":"GET /api/v2/organizations","chunkId":"reference/api/organizations#get-organizations"},{"kind":"code","literal":"[array item]","chunkId":"reference/api/organizations#get-organizations"},{"kind":"code","literal":"» created_at","chunkId":"reference/api/organizations#get-organizations"},{"kind":"code","literal":"» description","chunkId":"reference/api/organizations#get-organizations"},{"kind":"code","literal":"» display_name","chunkId":"reference/api/organizations#get-organizations"},{"kind":"code","literal":"» icon","chunkId":"reference/api/organizations#get-organizations"},{"kind":"code","literal":"» id","chunkId":"reference/api/organizations#get-organizations"},{"kind":"code","literal":"» is_default","chunkId":"reference/api/organizations#get-organizations"},{"kind":"code","literal":"» name","chunkId":"reference/api/organizations#get-organizations"},{"kind":"code","literal":"» updated_at","chunkId":"reference/api/organizations#get-organizations"},{"kind":"value","literal":"section-6","chunkId":"reference/api/organizations#get-organizations"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/organizations#get-organizations"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/organizations#get-organizations"},{"kind":"value","literal":"codersdk.Organization","chunkId":"reference/api/organizations#get-organizations"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/organizations#get-organizations"}]
sources: [{"chunkId":"reference/api/organizations#get-organizations","url":"/docs/reference/api/organizations#get-organizations","anchor":"get-organizations"}]
---

Lists all organizations the caller can see, each with metadata and default status.
