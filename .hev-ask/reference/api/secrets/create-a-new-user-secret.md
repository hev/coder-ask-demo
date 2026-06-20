---
id: "reference/api/secrets#create-a-new-user-secret"
title: "Secrets"
heading: "Create a new user secret"
group: "Reference"
order: 1904
url: "/docs/reference/api/secrets#create-a-new-user-secret"
anchor: "create-a-new-user-secret"
terms: ["create","user","secret","creates","given","value","optional","name","file","path","surfaced","workspaces","example","request","curl","post","http","coder","server","8080","users","secrets","content","type","application","json","accept","session","token","description","string","created","2019","24t14","497f6eca","6276","4993","bfeb","53cbbbba6f08","updated"]
hash: "8e075217631f2543606ab42563863ad2214e3dba78b524a71583198aa9085ac7"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/users/{user}/secrets \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/secrets#create-a-new-user-secret"},{"kind":"code","literal":"{\n  \"description\": \"string\",\n  \"env_name\": \"string\",\n  \"file_path\": \"string\",\n  \"name\": \"string\",\n  \"value\": \"string\"\n}","chunkId":"reference/api/secrets#create-a-new-user-secret"},{"kind":"code","literal":"{\n  \"created_at\": \"2019-08-24T14:15:22Z\",\n  \"description\": \"string\",\n  \"env_name\": \"string\",\n  \"file_path\": \"string\",\n  \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n  \"name\": \"string\",\n  \"updated_at\": \"2019-08-24T14:15:22Z\"\n}","chunkId":"reference/api/secrets#create-a-new-user-secret"},{"kind":"code","literal":"POST /api/v2/users/{user}/secrets","chunkId":"reference/api/secrets#create-a-new-user-secret"},{"kind":"code","literal":"user","chunkId":"reference/api/secrets#create-a-new-user-secret"},{"kind":"code","literal":"body","chunkId":"reference/api/secrets#create-a-new-user-secret"},{"kind":"value","literal":"section-6","chunkId":"reference/api/secrets#create-a-new-user-secret"},{"kind":"value","literal":"codersdk.CreateUserSecretRequest","chunkId":"reference/api/secrets#create-a-new-user-secret"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/secrets#create-a-new-user-secret"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/secrets#create-a-new-user-secret"},{"kind":"value","literal":"codersdk.UserSecret","chunkId":"reference/api/secrets#create-a-new-user-secret"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/secrets#create-a-new-user-secret"}]
sources: [{"chunkId":"reference/api/secrets#create-a-new-user-secret","url":"/docs/reference/api/secrets#create-a-new-user-secret","anchor":"create-a-new-user-secret"}]
---

Creates a new secret for a given user, with a value and optional env-var name and file path so it can be surfaced to workspaces.
