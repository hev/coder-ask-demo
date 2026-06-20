---
id: "reference/api/secrets#update-a-user-secret"
title: "Secrets"
heading: "Update a user secret"
group: "Reference"
order: 1908
url: "/docs/reference/api/secrets#update-a-user-secret"
anchor: "update-a-user-secret"
terms: ["update","user","secret","updates","existing","changing","value","description","name","file","path","example","request","curl","patch","http","coder","server","8080","users","secrets","content","type","application","json","accept","session","token","string","created","2019","24t14","497f6eca","6276","4993","bfeb","53cbbbba6f08","updated","body","section"]
hash: "1733a151fbed1587705fdc2bf2f1801e6c5e22b85459826a4a80f463261a3302"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PATCH http://coder-server:8080/api/v2/users/{user}/secrets/{name} \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/secrets#update-a-user-secret"},{"kind":"code","literal":"{\n  \"description\": \"string\",\n  \"env_name\": \"string\",\n  \"file_path\": \"string\",\n  \"value\": \"string\"\n}","chunkId":"reference/api/secrets#update-a-user-secret"},{"kind":"code","literal":"{\n  \"created_at\": \"2019-08-24T14:15:22Z\",\n  \"description\": \"string\",\n  \"env_name\": \"string\",\n  \"file_path\": \"string\",\n  \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n  \"name\": \"string\",\n  \"updated_at\": \"2019-08-24T14:15:22Z\"\n}","chunkId":"reference/api/secrets#update-a-user-secret"},{"kind":"code","literal":"PATCH /api/v2/users/{user}/secrets/{name}","chunkId":"reference/api/secrets#update-a-user-secret"},{"kind":"code","literal":"user","chunkId":"reference/api/secrets#update-a-user-secret"},{"kind":"code","literal":"name","chunkId":"reference/api/secrets#update-a-user-secret"},{"kind":"code","literal":"body","chunkId":"reference/api/secrets#update-a-user-secret"},{"kind":"value","literal":"section-6","chunkId":"reference/api/secrets#update-a-user-secret"},{"kind":"value","literal":"codersdk.UpdateUserSecretRequest","chunkId":"reference/api/secrets#update-a-user-secret"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/secrets#update-a-user-secret"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/secrets#update-a-user-secret"},{"kind":"value","literal":"codersdk.UserSecret","chunkId":"reference/api/secrets#update-a-user-secret"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/secrets#update-a-user-secret"}]
sources: [{"chunkId":"reference/api/secrets#update-a-user-secret","url":"/docs/reference/api/secrets#update-a-user-secret","anchor":"update-a-user-secret"}]
---

Updates an existing user secret, changing its value, description, env-var name, or file path.
