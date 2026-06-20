---
id: "reference/api/members#add-organization-member"
title: "Members"
heading: "Add organization member"
group: "Reference"
order: 1327
url: "/docs/reference/api/members#add-organization-member"
anchor: "add-organization-member"
terms: ["organization","member","adds","user","returning","resulting","membership","roles","example","request","curl","post","http","coder","server","8080","organizations","members","accept","application","json","session","token","created","2019","24t14","7c60d51f","b44e","4682","87d6","449835ea4de6","display","name","string","updated","a169451c","8525","4352","b8ca","070dd449a1a5"]
hash: "caf292109d1f5443617107a30be624c833b9847a7a32b82a7b069196301e18f7"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/organizations/{organization}/members/{user} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/members#add-organization-member"},{"kind":"code","literal":"{\n  \"created_at\": \"2019-08-24T14:15:22Z\",\n  \"organization_id\": \"7c60d51f-b44e-4682-87d6-449835ea4de6\",\n  \"roles\": [\n    {\n      \"display_name\": \"string\",\n      \"name\": \"string\",\n      \"organization_id\": \"string\"\n    }\n  ],\n  \"updated_at\": \"2019-08-24T14:15:22Z\",\n  \"user_id\": \"a169451c-8525-4352-b8ca-070dd449a1a5\"\n}","chunkId":"reference/api/members#add-organization-member"},{"kind":"code","literal":"POST /api/v2/organizations/{organization}/members/{user}","chunkId":"reference/api/members#add-organization-member"},{"kind":"code","literal":"organization","chunkId":"reference/api/members#add-organization-member"},{"kind":"code","literal":"user","chunkId":"reference/api/members#add-organization-member"},{"kind":"value","literal":"section-6","chunkId":"reference/api/members#add-organization-member"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/members#add-organization-member"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/members#add-organization-member"},{"kind":"value","literal":"codersdk.OrganizationMember","chunkId":"reference/api/members#add-organization-member"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/members#add-organization-member"}]
sources: [{"chunkId":"reference/api/members#add-organization-member","url":"/docs/reference/api/members#add-organization-member","anchor":"add-organization-member"}]
---

Adds a user to an organization, returning the resulting organization membership with its roles.
