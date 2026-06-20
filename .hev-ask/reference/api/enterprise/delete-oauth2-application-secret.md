---
id: "reference/api/enterprise#delete-oauth2-application-secret"
title: "Enterprise"
heading: "Delete OAuth2 application secret"
group: "Reference"
order: 1223
url: "/docs/reference/api/enterprise#delete-oauth2-application-secret"
anchor: "delete-oauth2-application-secret"
terms: ["delete","oauth2","application","secret","deletes","specific","client","example","request","curl","http","coder","server","8080","provider","apps","secrets","secretid","session","token","section","tools","ietf","code","samples","apikey","parameters","name","type","required","description","path","string","true","responses","status","meaning","schema","content","perform"]
hash: "39041893e8d88278f560ea86c7cc6421daa882aadee80627a147914fe82a3cd2"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X DELETE http://coder-server:8080/api/v2/oauth2-provider/apps/{app}/secrets/{secretID} \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/enterprise#delete-oauth2-application-secret"},{"kind":"code","literal":"DELETE /api/v2/oauth2-provider/apps/{app}/secrets/{secretID}","chunkId":"reference/api/enterprise#delete-oauth2-application-secret"},{"kind":"code","literal":"app","chunkId":"reference/api/enterprise#delete-oauth2-application-secret"},{"kind":"code","literal":"secretID","chunkId":"reference/api/enterprise#delete-oauth2-application-secret"},{"kind":"value","literal":"section-6","chunkId":"reference/api/enterprise#delete-oauth2-application-secret"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/enterprise#delete-oauth2-application-secret"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/enterprise#delete-oauth2-application-secret"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/enterprise#delete-oauth2-application-secret"}]
sources: [{"chunkId":"reference/api/enterprise#delete-oauth2-application-secret","url":"/docs/reference/api/enterprise#delete-oauth2-application-secret","anchor":"delete-oauth2-application-secret"}]
---

Deletes a specific client secret from an OAuth2 application.
