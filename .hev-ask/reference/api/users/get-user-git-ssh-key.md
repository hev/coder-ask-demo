---
id: "reference/api/users#get-user-git-ssh-key"
title: "Users"
heading: "Get user Git SSH key"
group: "Reference"
order: 1980
url: "/docs/reference/api/users#get-user-git-ssh-key"
anchor: "get-user-git-ssh-key"
terms: ["user","returns","pair","coder","manages","example","request","curl","http","server","8080","users","gitsshkey","accept","application","json","session","token","created","2019","24t14","public","string","updated","a169451c","8525","4352","b8ca","070dd449a1a5","section","tools","ietf","codersdk","code","samples","apikey","parameters","name","type","required"]
hash: "5def7d9fab355b16c55b0c6e4a62e5cbb4926bd8a8980b80741d8b373eaff557"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/{user}/gitsshkey \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#get-user-git-ssh-key"},{"kind":"code","literal":"{\n  \"created_at\": \"2019-08-24T14:15:22Z\",\n  \"public_key\": \"string\",\n  \"updated_at\": \"2019-08-24T14:15:22Z\",\n  \"user_id\": \"a169451c-8525-4352-b8ca-070dd449a1a5\"\n}","chunkId":"reference/api/users#get-user-git-ssh-key"},{"kind":"code","literal":"GET /api/v2/users/{user}/gitsshkey","chunkId":"reference/api/users#get-user-git-ssh-key"},{"kind":"code","literal":"user","chunkId":"reference/api/users#get-user-git-ssh-key"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#get-user-git-ssh-key"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#get-user-git-ssh-key"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#get-user-git-ssh-key"},{"kind":"value","literal":"codersdk.GitSSHKey","chunkId":"reference/api/users#get-user-git-ssh-key"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#get-user-git-ssh-key"}]
sources: [{"chunkId":"reference/api/users#get-user-git-ssh-key","url":"/docs/reference/api/users#get-user-git-ssh-key","anchor":"get-user-git-ssh-key"}]
---

Returns the Git SSH key pair Coder manages for a user.
