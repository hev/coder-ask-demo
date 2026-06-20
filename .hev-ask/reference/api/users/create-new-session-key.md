---
id: "reference/api/users#create-new-session-key"
title: "Users"
heading: "Create new session key"
group: "Reference"
order: 1964
url: "/docs/reference/api/users#create-new-session-key"
anchor: "create-new-session-key"
terms: ["create","session","creates","authenticated","user","example","request","curl","post","http","coder","server","8080","users","keys","accept","application","json","token","string","section","tools","ietf","codersdk","generateapikeyresponse","code","samples","apikey","parameters","name","type","required","description","path","true","responses","response","status","meaning","schema"]
hash: "4d5e65339eba3e58089b2235664ddcae019a7c6f49b5ca094da952a35b3aac16"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/users/{user}/keys \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#create-new-session-key"},{"kind":"code","literal":"{\n  \"key\": \"string\"\n}","chunkId":"reference/api/users#create-new-session-key"},{"kind":"code","literal":"POST /api/v2/users/{user}/keys","chunkId":"reference/api/users#create-new-session-key"},{"kind":"code","literal":"user","chunkId":"reference/api/users#create-new-session-key"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#create-new-session-key"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#create-new-session-key"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/users#create-new-session-key"},{"kind":"value","literal":"codersdk.GenerateAPIKeyResponse","chunkId":"reference/api/users#create-new-session-key"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/users#create-new-session-key"}]
sources: [{"chunkId":"reference/api/users#create-new-session-key","url":"/docs/reference/api/users#create-new-session-key","anchor":"create-new-session-key"}]
---

Creates a new session key (API key) for the authenticated user.
