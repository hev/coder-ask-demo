---
id: "reference/api/secrets#list-user-secrets"
title: "Secrets"
heading: "List user secrets"
group: "Reference"
order: 1907
url: "/docs/reference/api/secrets#list-user-secrets"
anchor: "list-user-secrets"
terms: ["list","user","secrets","lists","defined","returning","their","metadata","secret","values","included","example","request","curl","http","coder","server","8080","users","accept","application","json","session","token","created","2019","24t14","description","string","name","file","path","497f6eca","6276","4993","bfeb","53cbbbba6f08","updated","array","item"]
hash: "260fde0c8cda2306a8387a890305fa77357cf9d7fda50e7bb4749b49bd125756"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/{user}/secrets \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/secrets#list-user-secrets"},{"kind":"code","literal":"[\n  {\n    \"created_at\": \"2019-08-24T14:15:22Z\",\n    \"description\": \"string\",\n    \"env_name\": \"string\",\n    \"file_path\": \"string\",\n    \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n    \"name\": \"string\",\n    \"updated_at\": \"2019-08-24T14:15:22Z\"\n  }\n]","chunkId":"reference/api/secrets#list-user-secrets"},{"kind":"code","literal":"GET /api/v2/users/{user}/secrets","chunkId":"reference/api/secrets#list-user-secrets"},{"kind":"code","literal":"user","chunkId":"reference/api/secrets#list-user-secrets"},{"kind":"code","literal":"[array item]","chunkId":"reference/api/secrets#list-user-secrets"},{"kind":"code","literal":"» created_at","chunkId":"reference/api/secrets#list-user-secrets"},{"kind":"code","literal":"» description","chunkId":"reference/api/secrets#list-user-secrets"},{"kind":"code","literal":"» env_name","chunkId":"reference/api/secrets#list-user-secrets"},{"kind":"code","literal":"» file_path","chunkId":"reference/api/secrets#list-user-secrets"},{"kind":"code","literal":"» id","chunkId":"reference/api/secrets#list-user-secrets"},{"kind":"code","literal":"» name","chunkId":"reference/api/secrets#list-user-secrets"},{"kind":"code","literal":"» updated_at","chunkId":"reference/api/secrets#list-user-secrets"},{"kind":"value","literal":"section-6","chunkId":"reference/api/secrets#list-user-secrets"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/secrets#list-user-secrets"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/secrets#list-user-secrets"},{"kind":"value","literal":"codersdk.UserSecret","chunkId":"reference/api/secrets#list-user-secrets"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/secrets#list-user-secrets"}]
sources: [{"chunkId":"reference/api/secrets#list-user-secrets","url":"/docs/reference/api/secrets#list-user-secrets","anchor":"list-user-secrets"}]
---

Lists all secrets defined for a user, returning their metadata (the secret values are not included).
