---
id: "reference/api/users#create-new-user"
title: "Users"
heading: "Create new user"
group: "Reference"
order: 1965
url: "/docs/reference/api/users#create-new-user"
anchor: "create-new-user"
terms: ["create","user","creates","account","example","request","curl","post","http","coder","server","8080","users","content","type","application","json","accept","session","token","email","login","name","string","organization","497f6eca","6276","4993","bfeb","53cbbbba6f08","password","roles","service","true","status","active","username","body","section","codersdk"]
hash: "1d47ca7590b0b395739c04f505e6084e35880f63506b6222d5909fe91b973f31"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/users \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#create-new-user"},{"kind":"code","literal":"{\n  \"email\": \"user@example.com\",\n  \"login_type\": \"\",\n  \"name\": \"string\",\n  \"organization_ids\": [\n    \"497f6eca-6276-4993-bfeb-53cbbbba6f08\"\n  ],\n  \"password\": \"string\",\n  \"roles\": [\n    \"string\"\n  ],\n  \"service_account\": true,\n  \"user_status\": \"active\",\n  \"username\": \"string\"\n}","chunkId":"reference/api/users#create-new-user"},{"kind":"code","literal":"POST /api/v2/users","chunkId":"reference/api/users#create-new-user"},{"kind":"code","literal":"body","chunkId":"reference/api/users#create-new-user"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#create-new-user"},{"kind":"value","literal":"codersdk.CreateUserRequestWithOrgs","chunkId":"reference/api/users#create-new-user"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#create-new-user"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/users#create-new-user"},{"kind":"value","literal":"codersdk.User","chunkId":"reference/api/users#create-new-user"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/users#create-new-user"}]
sources: [{"chunkId":"reference/api/users#create-new-user","url":"/docs/reference/api/users#create-new-user","anchor":"create-new-user"}]
---

Creates a new user account.
