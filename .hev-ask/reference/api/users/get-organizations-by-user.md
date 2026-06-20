---
id: "reference/api/users#get-organizations-by-user"
title: "Users"
heading: "Get organizations by user"
group: "Reference"
order: 1977
url: "/docs/reference/api/users#get-organizations-by-user"
anchor: "get-organizations-by-user"
terms: ["organizations","user","returns","member","example","request","curl","http","coder","server","8080","users","accept","application","json","session","token","created","2019","24t14","description","string","display","name","icon","497f6eca","6276","4993","bfeb","53cbbbba6f08","default","true","updated","array","item","section","tools","ietf","codersdk","organization"]
hash: "d86dd0505f4c9c9118ed4b95699fd1dac27cbc4c0c1af7c0b604fca759c6f50d"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/{user}/organizations \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#get-organizations-by-user"},{"kind":"code","literal":"[\n  {\n    \"created_at\": \"2019-08-24T14:15:22Z\",\n    \"description\": \"string\",\n    \"display_name\": \"string\",\n    \"icon\": \"string\",\n    \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n    \"is_default\": true,\n    \"name\": \"string\",\n    \"updated_at\": \"2019-08-24T14:15:22Z\"\n  }\n]","chunkId":"reference/api/users#get-organizations-by-user"},{"kind":"code","literal":"GET /api/v2/users/{user}/organizations","chunkId":"reference/api/users#get-organizations-by-user"},{"kind":"code","literal":"user","chunkId":"reference/api/users#get-organizations-by-user"},{"kind":"code","literal":"[array item]","chunkId":"reference/api/users#get-organizations-by-user"},{"kind":"code","literal":"» created_at","chunkId":"reference/api/users#get-organizations-by-user"},{"kind":"code","literal":"» description","chunkId":"reference/api/users#get-organizations-by-user"},{"kind":"code","literal":"» display_name","chunkId":"reference/api/users#get-organizations-by-user"},{"kind":"code","literal":"» icon","chunkId":"reference/api/users#get-organizations-by-user"},{"kind":"code","literal":"» id","chunkId":"reference/api/users#get-organizations-by-user"},{"kind":"code","literal":"» is_default","chunkId":"reference/api/users#get-organizations-by-user"},{"kind":"code","literal":"» name","chunkId":"reference/api/users#get-organizations-by-user"},{"kind":"code","literal":"» updated_at","chunkId":"reference/api/users#get-organizations-by-user"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#get-organizations-by-user"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#get-organizations-by-user"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#get-organizations-by-user"},{"kind":"value","literal":"codersdk.Organization","chunkId":"reference/api/users#get-organizations-by-user"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#get-organizations-by-user"}]
sources: [{"chunkId":"reference/api/users#get-organizations-by-user","url":"/docs/reference/api/users#get-organizations-by-user","anchor":"get-organizations-by-user"}]
---

Returns the organizations a user is a member of.
