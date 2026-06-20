---
id: "reference/api/users#regenerate-user-ssh-key"
title: "Users"
heading: "Regenerate user SSH key"
group: "Reference"
order: 1989
url: "/docs/reference/api/users#regenerate-user-ssh-key"
anchor: "regenerate-user-ssh-key"
terms: ["regenerate","user","regenerates","pair","coder","manages","example","request","curl","http","server","8080","users","gitsshkey","accept","application","json","session","token","created","2019","24t14","public","string","updated","a169451c","8525","4352","b8ca","070dd449a1a5","section","tools","ietf","codersdk","code","samples","apikey","parameters","name","type"]
hash: "124fc593e85a31cadffb0b9bb1594c70c12743db036034227cf07cbfafe4efb7"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/users/{user}/gitsshkey \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#regenerate-user-ssh-key"},{"kind":"code","literal":"{\n  \"created_at\": \"2019-08-24T14:15:22Z\",\n  \"public_key\": \"string\",\n  \"updated_at\": \"2019-08-24T14:15:22Z\",\n  \"user_id\": \"a169451c-8525-4352-b8ca-070dd449a1a5\"\n}","chunkId":"reference/api/users#regenerate-user-ssh-key"},{"kind":"code","literal":"PUT /api/v2/users/{user}/gitsshkey","chunkId":"reference/api/users#regenerate-user-ssh-key"},{"kind":"code","literal":"user","chunkId":"reference/api/users#regenerate-user-ssh-key"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#regenerate-user-ssh-key"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#regenerate-user-ssh-key"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#regenerate-user-ssh-key"},{"kind":"value","literal":"codersdk.GitSSHKey","chunkId":"reference/api/users#regenerate-user-ssh-key"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#regenerate-user-ssh-key"}]
sources: [{"chunkId":"reference/api/users#regenerate-user-ssh-key","url":"/docs/reference/api/users#regenerate-user-ssh-key","anchor":"regenerate-user-ssh-key"}]
---

Regenerates the Git SSH key pair Coder manages for a user.
