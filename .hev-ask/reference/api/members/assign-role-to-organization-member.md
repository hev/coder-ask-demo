---
id: "reference/api/members#assign-role-to-organization-member"
title: "Members"
heading: "Assign role to organization member"
group: "Reference"
order: 1328
url: "/docs/reference/api/members#assign-role-to-organization-member"
anchor: "assign-role-to-organization-member"
terms: ["assign","role","organization","member","sets","roles","assigned","within","returning","updated","membership","example","request","curl","http","coder","server","8080","organizations","members","user","content","type","application","json","accept","session","token","string","created","2019","24t14","7c60d51f","b44e","4682","87d6","449835ea4de6","display","name","a169451c"]
hash: "cef2b457323e514f478f3532676ac8006609b8b4edf7d6cb539b874945a11281"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/organizations/{organization}/members/{user}/roles \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/members#assign-role-to-organization-member"},{"kind":"code","literal":"{\n  \"roles\": [\n    \"string\"\n  ]\n}","chunkId":"reference/api/members#assign-role-to-organization-member"},{"kind":"code","literal":"{\n  \"created_at\": \"2019-08-24T14:15:22Z\",\n  \"organization_id\": \"7c60d51f-b44e-4682-87d6-449835ea4de6\",\n  \"roles\": [\n    {\n      \"display_name\": \"string\",\n      \"name\": \"string\",\n      \"organization_id\": \"string\"\n    }\n  ],\n  \"updated_at\": \"2019-08-24T14:15:22Z\",\n  \"user_id\": \"a169451c-8525-4352-b8ca-070dd449a1a5\"\n}","chunkId":"reference/api/members#assign-role-to-organization-member"},{"kind":"code","literal":"PUT /api/v2/organizations/{organization}/members/{user}/roles","chunkId":"reference/api/members#assign-role-to-organization-member"},{"kind":"code","literal":"organization","chunkId":"reference/api/members#assign-role-to-organization-member"},{"kind":"code","literal":"user","chunkId":"reference/api/members#assign-role-to-organization-member"},{"kind":"code","literal":"body","chunkId":"reference/api/members#assign-role-to-organization-member"},{"kind":"value","literal":"section-6","chunkId":"reference/api/members#assign-role-to-organization-member"},{"kind":"value","literal":"codersdk.UpdateRoles","chunkId":"reference/api/members#assign-role-to-organization-member"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/members#assign-role-to-organization-member"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/members#assign-role-to-organization-member"},{"kind":"value","literal":"codersdk.OrganizationMember","chunkId":"reference/api/members#assign-role-to-organization-member"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/members#assign-role-to-organization-member"}]
sources: [{"chunkId":"reference/api/members#assign-role-to-organization-member","url":"/docs/reference/api/members#assign-role-to-organization-member","anchor":"assign-role-to-organization-member"}]
---

Sets the roles assigned to a member within an organization, returning the updated membership.
