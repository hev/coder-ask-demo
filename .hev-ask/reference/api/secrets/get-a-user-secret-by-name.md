---
id: "reference/api/secrets#get-a-user-secret-by-name"
title: "Secrets"
heading: "Get a user secret by name"
group: "Reference"
order: 1906
url: "/docs/reference/api/secrets#get-a-user-secret-by-name"
anchor: "get-a-user-secret-by-name"
terms: ["user","secret","name","returns","metadata","single","looked","example","request","curl","http","coder","server","8080","users","secrets","accept","application","json","session","token","created","2019","24t14","description","string","file","path","497f6eca","6276","4993","bfeb","53cbbbba6f08","updated","section","tools","ietf","codersdk","usersecret","code"]
hash: "b2559bb421d3408e0cbc48bbf4c3829f3c89c10d24b8fb97c017bdc68f640030"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/{user}/secrets/{name} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/secrets#get-a-user-secret-by-name"},{"kind":"code","literal":"{\n  \"created_at\": \"2019-08-24T14:15:22Z\",\n  \"description\": \"string\",\n  \"env_name\": \"string\",\n  \"file_path\": \"string\",\n  \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n  \"name\": \"string\",\n  \"updated_at\": \"2019-08-24T14:15:22Z\"\n}","chunkId":"reference/api/secrets#get-a-user-secret-by-name"},{"kind":"code","literal":"GET /api/v2/users/{user}/secrets/{name}","chunkId":"reference/api/secrets#get-a-user-secret-by-name"},{"kind":"code","literal":"user","chunkId":"reference/api/secrets#get-a-user-secret-by-name"},{"kind":"code","literal":"name","chunkId":"reference/api/secrets#get-a-user-secret-by-name"},{"kind":"value","literal":"section-6","chunkId":"reference/api/secrets#get-a-user-secret-by-name"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/secrets#get-a-user-secret-by-name"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/secrets#get-a-user-secret-by-name"},{"kind":"value","literal":"codersdk.UserSecret","chunkId":"reference/api/secrets#get-a-user-secret-by-name"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/secrets#get-a-user-secret-by-name"}]
sources: [{"chunkId":"reference/api/secrets#get-a-user-secret-by-name","url":"/docs/reference/api/secrets#get-a-user-secret-by-name","anchor":"get-a-user-secret-by-name"}]
---

Returns the metadata of a single user secret looked up by name.
