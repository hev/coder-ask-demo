---
id: "reference/api/authorization#change-password-with-a-one-time-passcode"
title: "Authorization"
heading: "Change password with a one-time passcode"
group: "Reference"
order: 1167
url: "/docs/reference/api/authorization#change-password-with-a-one-time-passcode"
anchor: "change-password-with-a-one-time-passcode"
terms: ["change","password","time","passcode","documents","endpoint","changes","user","sent","their","email","example","request","curl","post","http","coder","server","8080","users","content","type","application","json","string","body","section","codersdk","changepasswordwithonetimepasscoderequest","tools","ietf","code","samples","parameter","onetimepasscode","parameters","name","required","description","true"]
hash: "451e25d63b705c3efd08f9eeff48896601dad8ef1c59356c5780798365015f10"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/users/otp/change-password \\\n  -H 'Content-Type: application/json'","chunkId":"reference/api/authorization#change-password-with-a-one-time-passcode"},{"kind":"code","literal":"{\n  \"email\": \"user@example.com\",\n  \"one_time_passcode\": \"string\",\n  \"password\": \"string\"\n}","chunkId":"reference/api/authorization#change-password-with-a-one-time-passcode"},{"kind":"code","literal":"POST /api/v2/users/otp/change-password","chunkId":"reference/api/authorization#change-password-with-a-one-time-passcode"},{"kind":"code","literal":"body","chunkId":"reference/api/authorization#change-password-with-a-one-time-passcode"},{"kind":"value","literal":"section-6","chunkId":"reference/api/authorization#change-password-with-a-one-time-passcode"},{"kind":"value","literal":"codersdk.ChangePasswordWithOneTimePasscodeRequest","chunkId":"reference/api/authorization#change-password-with-a-one-time-passcode"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/authorization#change-password-with-a-one-time-passcode"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/authorization#change-password-with-a-one-time-passcode"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/authorization#change-password-with-a-one-time-passcode"}]
sources: [{"chunkId":"reference/api/authorization#change-password-with-a-one-time-passcode","url":"/docs/reference/api/authorization#change-password-with-a-one-time-passcode","anchor":"change-password-with-a-one-time-passcode"}]
---

Documents the endpoint that changes a user's password using a one-time passcode sent to their email.
