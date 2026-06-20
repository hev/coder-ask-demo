---
id: "reference/api/members#get-organization-member"
title: "Members"
heading: "Get organization member"
group: "Reference"
order: 1331
url: "/docs/reference/api/members#get-organization-member"
anchor: "get-organization-member"
terms: ["organization","member","fetches","single","their","user","data","roles","global","example","request","curl","http","coder","server","8080","organizations","members","accept","application","json","session","token","section","tools","ietf","codersdk","organizationmemberwithuserdata","code","samples","apikey","parameters","name","type","required","description","path","string","true","responses"]
hash: "4f086843e3a578d0935fd46048cebceb3af592c85d65f9499d8fdc1c0c8df25f"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/organizations/{organization}/members/{user} \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/members#get-organization-member"},{"kind":"code","literal":"GET /api/v2/organizations/{organization}/members/{user}","chunkId":"reference/api/members#get-organization-member"},{"kind":"code","literal":"organization","chunkId":"reference/api/members#get-organization-member"},{"kind":"code","literal":"user","chunkId":"reference/api/members#get-organization-member"},{"kind":"value","literal":"section-6","chunkId":"reference/api/members#get-organization-member"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/members#get-organization-member"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/members#get-organization-member"},{"kind":"value","literal":"codersdk.OrganizationMemberWithUserData","chunkId":"reference/api/members#get-organization-member"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/members#get-organization-member"}]
sources: [{"chunkId":"reference/api/members#get-organization-member","url":"/docs/reference/api/members#get-organization-member","anchor":"get-organization-member"}]
---

Fetches a single organization member with their user data, roles, and global roles.
