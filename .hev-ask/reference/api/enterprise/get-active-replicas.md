---
id: "reference/api/enterprise#get-active-replicas"
title: "Enterprise"
heading: "Get active replicas"
group: "Reference"
order: 1229
url: "/docs/reference/api/enterprise#get-active-replicas"
anchor: "get-active-replicas"
terms: ["active","replicas","lists","server","high","availability","deployment","reporting","replica","hostname","region","database","latency","relay","address","example","request","curl","http","coder","8080","accept","application","json","session","token","created","2019","24t14","error","string","497f6eca","6276","4993","bfeb","53cbbbba6f08","array","item","section","tools"]
hash: "8e4fe1068fdb3c9de11acf56edfbed8f617a55c70a6c672c3ac10389f1014503"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/replicas \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-active-replicas"},{"kind":"code","literal":"[\n  {\n    \"created_at\": \"2019-08-24T14:15:22Z\",\n    \"database_latency\": 0,\n    \"error\": \"string\",\n    \"hostname\": \"string\",\n    \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n    \"region_id\": 0,\n    \"relay_address\": \"string\"\n  }\n]","chunkId":"reference/api/enterprise#get-active-replicas"},{"kind":"code","literal":"GET /api/v2/replicas","chunkId":"reference/api/enterprise#get-active-replicas"},{"kind":"code","literal":"[array item]","chunkId":"reference/api/enterprise#get-active-replicas"},{"kind":"code","literal":"» created_at","chunkId":"reference/api/enterprise#get-active-replicas"},{"kind":"code","literal":"» database_latency","chunkId":"reference/api/enterprise#get-active-replicas"},{"kind":"code","literal":"» error","chunkId":"reference/api/enterprise#get-active-replicas"},{"kind":"code","literal":"» hostname","chunkId":"reference/api/enterprise#get-active-replicas"},{"kind":"code","literal":"» id","chunkId":"reference/api/enterprise#get-active-replicas"},{"kind":"code","literal":"» region_id","chunkId":"reference/api/enterprise#get-active-replicas"},{"kind":"code","literal":"» relay_address","chunkId":"reference/api/enterprise#get-active-replicas"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-active-replicas"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-active-replicas"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-active-replicas"},{"kind":"value","literal":"codersdk.Replica","chunkId":"reference/api/enterprise#get-active-replicas"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-active-replicas"}]
sources: [{"chunkId":"reference/api/enterprise#get-active-replicas","url":"/docs/reference/api/enterprise#get-active-replicas","anchor":"get-active-replicas"}]
---

Lists active server replicas in a high-availability deployment, reporting per-replica hostname, region, database latency, and relay address.
