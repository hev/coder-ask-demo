---
id: "reference/api/authorization#log-in-user"
title: "Authorization"
heading: "Log in user"
group: "Reference"
order: 1171
url: "/docs/reference/api/authorization#log-in-user"
anchor: "log-in-user"
terms: ["user","documents","endpoint","logs","email","password","returns","session","token","example","request","curl","post","http","coder","server","8080","users","login","content","type","application","json","accept","string","body","section","codersdk","loginwithpasswordrequest","tools","ietf","loginwithpasswordresponse","code","samples","parameter","parameters","name","required","description","true"]
hash: "3e7fc672ec6244582b17bc4bcd984a547726c0df2b29f5266c791dd3d9957b03"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/users/login \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json'","chunkId":"reference/api/authorization#log-in-user"},{"kind":"code","literal":"{\n  \"email\": \"user@example.com\",\n  \"password\": \"string\"\n}","chunkId":"reference/api/authorization#log-in-user"},{"kind":"code","literal":"{\n  \"session_token\": \"string\"\n}","chunkId":"reference/api/authorization#log-in-user"},{"kind":"code","literal":"POST /api/v2/users/login","chunkId":"reference/api/authorization#log-in-user"},{"kind":"code","literal":"body","chunkId":"reference/api/authorization#log-in-user"},{"kind":"value","literal":"section-6","chunkId":"reference/api/authorization#log-in-user"},{"kind":"value","literal":"codersdk.LoginWithPasswordRequest","chunkId":"reference/api/authorization#log-in-user"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/authorization#log-in-user"},{"kind":"value","literal":"section-6.3.2","chunkId":"reference/api/authorization#log-in-user"},{"kind":"value","literal":"codersdk.LoginWithPasswordResponse","chunkId":"reference/api/authorization#log-in-user"},{"kind":"value","literal":"6.3.2","chunkId":"reference/api/authorization#log-in-user"}]
sources: [{"chunkId":"reference/api/authorization#log-in-user","url":"/docs/reference/api/authorization#log-in-user","anchor":"log-in-user"}]
---

Documents the endpoint that logs a user in with email and password and returns a session token.
