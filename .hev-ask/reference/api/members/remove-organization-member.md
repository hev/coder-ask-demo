---
id: "reference/api/members#remove-organization-member"
title: "Members"
heading: "Remove organization member"
group: "Reference"
order: 1336
url: "/docs/reference/api/members#remove-organization-member"
anchor: "remove-organization-member"
terms: ["remove","organization","member","removes","user","returning","content","success","example","request","curl","delete","http","coder","server","8080","organizations","members","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","string","true","responses","status","meaning","schema","perform","operation"]
hash: "4d20e5f93b7a925b7a08cbc2dc2261881af63657194a84ce9591e945b697425a"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/organizations/{organization}/members/{user} \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/members#remove-organization-member"},{"kind":"code","literal":"DELETE /api/v2/organizations/{organization}/members/{user}","chunkId":"reference/api/members#remove-organization-member"},{"kind":"code","literal":"organization","chunkId":"reference/api/members#remove-organization-member"},{"kind":"code","literal":"user","chunkId":"reference/api/members#remove-organization-member"},{"kind":"value","literal":"section-6","chunkId":"reference/api/members#remove-organization-member"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/members#remove-organization-member"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/members#remove-organization-member"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/members#remove-organization-member"}]
sources: [{"chunkId":"reference/api/members#remove-organization-member","url":"/docs/reference/api/members#remove-organization-member","anchor":"remove-organization-member"}]
---

Removes a user from an organization, returning no content on success.
