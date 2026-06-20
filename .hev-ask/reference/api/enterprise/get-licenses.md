---
id: "reference/api/enterprise#get-licenses"
title: "Enterprise"
heading: "Get licenses"
group: "Reference"
order: 1241
url: "/docs/reference/api/enterprise#get-licenses"
anchor: "get-licenses"
terms: ["licenses","lists","installed","parsed","claims","upload","timestamp","example","request","curl","http","coder","server","8080","accept","application","json","session","token","uploaded","2019","24t14","uuid","095be615","a8ad","4c33","8e9c","c7612fbf6c9f","array","item","section","tools","ietf","codersdk","license","code","samples","apikey","responses","response"]
hash: "f857a502d9b7c8a554e680790752ab5d492560f10248cae70f5f0e2dac9ed3c9"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/licenses \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#get-licenses"},{"kind":"code","literal":"[\n  {\n    \"claims\": {},\n    \"id\": 0,\n    \"uploaded_at\": \"2019-08-24T14:15:22Z\",\n    \"uuid\": \"095be615-a8ad-4c33-8e9c-c7612fbf6c9f\"\n  }\n]","chunkId":"reference/api/enterprise#get-licenses"},{"kind":"code","literal":"GET /api/v2/licenses","chunkId":"reference/api/enterprise#get-licenses"},{"kind":"code","literal":"[array item]","chunkId":"reference/api/enterprise#get-licenses"},{"kind":"code","literal":"» claims","chunkId":"reference/api/enterprise#get-licenses"},{"kind":"code","literal":"» id","chunkId":"reference/api/enterprise#get-licenses"},{"kind":"code","literal":"» uploaded_at","chunkId":"reference/api/enterprise#get-licenses"},{"kind":"code","literal":"» uuid","chunkId":"reference/api/enterprise#get-licenses"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#get-licenses"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#get-licenses"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/enterprise#get-licenses"},{"kind":"value","literal":"codersdk.License","chunkId":"reference/api/enterprise#get-licenses"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/enterprise#get-licenses"}]
sources: [{"chunkId":"reference/api/enterprise#get-licenses","url":"/docs/reference/api/enterprise#get-licenses","anchor":"get-licenses"}]
---

Lists all installed licenses, each with its parsed JWT claims, ID, and upload timestamp.
