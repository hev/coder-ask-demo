---
id: "reference/api/authorization#validate-user-password"
title: "Authorization"
heading: "Validate user password"
group: "Reference"
order: 1173
url: "/docs/reference/api/authorization#validate-user-password"
anchor: "validate-user-password"
terms: ["validate","user","password","documents","endpoint","validates","candidate","against","configured","policy","reports","whether","valid","example","request","curl","post","http","coder","server","8080","users","content","type","application","json","accept","session","token","string","details","true","body","section","codersdk","validateuserpasswordrequest","tools","ietf","validateuserpasswordresponse","code"]
hash: "cb3109c3e7ad1d5f9b081319021763f1f4bbc8222fc3e69122a2447356ccb0db"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/users/validate-password \\\n  -H 'Content-Type: application/json' \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/authorization#validate-user-password"},{"kind":"code","literal":"{\n  \"password\": \"string\"\n}","chunkId":"reference/api/authorization#validate-user-password"},{"kind":"code","literal":"{\n  \"details\": \"string\",\n  \"valid\": true\n}","chunkId":"reference/api/authorization#validate-user-password"},{"kind":"code","literal":"POST /api/v2/users/validate-password","chunkId":"reference/api/authorization#validate-user-password"},{"kind":"code","literal":"body","chunkId":"reference/api/authorization#validate-user-password"},{"kind":"value","literal":"section-6","chunkId":"reference/api/authorization#validate-user-password"},{"kind":"value","literal":"codersdk.ValidateUserPasswordRequest","chunkId":"reference/api/authorization#validate-user-password"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/authorization#validate-user-password"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/authorization#validate-user-password"},{"kind":"value","literal":"codersdk.ValidateUserPasswordResponse","chunkId":"reference/api/authorization#validate-user-password"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/authorization#validate-user-password"}]
sources: [{"chunkId":"reference/api/authorization#validate-user-password","url":"/docs/reference/api/authorization#validate-user-password","anchor":"validate-user-password"}]
---

Documents the endpoint that validates a candidate password against the configured password policy and reports whether it is valid.
