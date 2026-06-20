---
id: "reference/api/users#get-autofill-build-parameters-for-user"
title: "Users"
heading: "Get autofill build parameters for user"
group: "Reference"
order: 1973
url: "/docs/reference/api/users#get-autofill-build-parameters-for-user"
anchor: "get-autofill-build-parameters-for-user"
terms: ["autofill","build","parameters","user","returns","previously","fill","workspace","forms","example","request","curl","http","coder","server","8080","users","template","string","accept","application","json","session","token","name","value","array","item","section","tools","ietf","codersdk","userparameter","code","samples","templateid","apikey","type","required","description"]
hash: "9eb6a1c6f5c2d0df64ff70a6814fb267c06a14aba66f833013bb3a326e9c7d98"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/{user}/autofill-parameters?template_id=string \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#get-autofill-build-parameters-for-user"},{"kind":"code","literal":"[\n  {\n    \"name\": \"string\",\n    \"value\": \"string\"\n  }\n]","chunkId":"reference/api/users#get-autofill-build-parameters-for-user"},{"kind":"code","literal":"GET /api/v2/users/{user}/autofill-parameters","chunkId":"reference/api/users#get-autofill-build-parameters-for-user"},{"kind":"code","literal":"user","chunkId":"reference/api/users#get-autofill-build-parameters-for-user"},{"kind":"code","literal":"template_id","chunkId":"reference/api/users#get-autofill-build-parameters-for-user"},{"kind":"code","literal":"[array item]","chunkId":"reference/api/users#get-autofill-build-parameters-for-user"},{"kind":"code","literal":"» name","chunkId":"reference/api/users#get-autofill-build-parameters-for-user"},{"kind":"code","literal":"» value","chunkId":"reference/api/users#get-autofill-build-parameters-for-user"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#get-autofill-build-parameters-for-user"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#get-autofill-build-parameters-for-user"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#get-autofill-build-parameters-for-user"},{"kind":"value","literal":"codersdk.UserParameter","chunkId":"reference/api/users#get-autofill-build-parameters-for-user"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#get-autofill-build-parameters-for-user"}]
sources: [{"chunkId":"reference/api/users#get-autofill-build-parameters-for-user","url":"/docs/reference/api/users#get-autofill-build-parameters-for-user","anchor":"get-autofill-build-parameters-for-user"}]
---

Returns previously used build parameters that can pre-fill a user's new workspace forms.
