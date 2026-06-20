---
id: "reference/api/users#get-organization-by-user-and-organization-name"
title: "Users"
heading: "Get organization by user and organization name"
group: "Reference"
order: 1976
url: "/docs/reference/api/users#get-organization-by-user-and-organization-name"
anchor: "get-organization-by-user-and-organization-name"
terms: ["organization","user","name","returns","belongs","looked","example","request","curl","http","coder","server","8080","users","organizations","organizationname","accept","application","json","session","token","created","2019","24t14","description","string","display","icon","497f6eca","6276","4993","bfeb","53cbbbba6f08","default","true","updated","section","tools","ietf","codersdk"]
hash: "625c92d5af4786206fc6ce59feca305cb766be8271910ba46265a4e03e2e8f5b"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/{user}/organizations/{organizationname} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#get-organization-by-user-and-organization-name"},{"kind":"code","literal":"{\n  \"created_at\": \"2019-08-24T14:15:22Z\",\n  \"description\": \"string\",\n  \"display_name\": \"string\",\n  \"icon\": \"string\",\n  \"id\": \"497f6eca-6276-4993-bfeb-53cbbbba6f08\",\n  \"is_default\": true,\n  \"name\": \"string\",\n  \"updated_at\": \"2019-08-24T14:15:22Z\"\n}","chunkId":"reference/api/users#get-organization-by-user-and-organization-name"},{"kind":"code","literal":"GET /api/v2/users/{user}/organizations/{organizationname}","chunkId":"reference/api/users#get-organization-by-user-and-organization-name"},{"kind":"code","literal":"user","chunkId":"reference/api/users#get-organization-by-user-and-organization-name"},{"kind":"code","literal":"organizationname","chunkId":"reference/api/users#get-organization-by-user-and-organization-name"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#get-organization-by-user-and-organization-name"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#get-organization-by-user-and-organization-name"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#get-organization-by-user-and-organization-name"},{"kind":"value","literal":"codersdk.Organization","chunkId":"reference/api/users#get-organization-by-user-and-organization-name"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#get-organization-by-user-and-organization-name"}]
sources: [{"chunkId":"reference/api/users#get-organization-by-user-and-organization-name","url":"/docs/reference/api/users#get-organization-by-user-and-organization-name","anchor":"get-organization-by-user-and-organization-name"}]
---

Returns an organization a user belongs to, looked up by organization name.
