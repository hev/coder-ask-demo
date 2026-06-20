---
id: "reference/api/enterprise#delete-oauth2-application"
title: "Enterprise"
heading: "Delete OAuth2 application"
group: "Reference"
order: 1222
url: "/docs/reference/api/enterprise#delete-oauth2-application"
anchor: "delete-oauth2-application"
terms: ["delete","oauth2","application","deletes","provider","returning","content","success","example","request","curl","http","coder","server","8080","apps","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","string","true","responses","status","meaning","schema","perform","operation","must","authenticated"]
hash: "18ae356ae3eef7970b33dc5b070cd28a74c5079e7ba37afce73fe82b7c06e1ee"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/oauth2-provider/apps/{app} \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#delete-oauth2-application"},{"kind":"code","literal":"DELETE /api/v2/oauth2-provider/apps/{app}","chunkId":"reference/api/enterprise#delete-oauth2-application"},{"kind":"code","literal":"app","chunkId":"reference/api/enterprise#delete-oauth2-application"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#delete-oauth2-application"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#delete-oauth2-application"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/enterprise#delete-oauth2-application"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/enterprise#delete-oauth2-application"}]
sources: [{"chunkId":"reference/api/enterprise#delete-oauth2-application","url":"/docs/reference/api/enterprise#delete-oauth2-application","anchor":"delete-oauth2-application"}]
---

Deletes an OAuth2 provider application by ID, returning no content on success.
