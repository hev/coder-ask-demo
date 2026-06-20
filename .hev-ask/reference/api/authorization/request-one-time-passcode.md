---
id: "reference/api/authorization#request-one-time-passcode"
title: "Authorization"
heading: "Request one-time passcode"
group: "Reference"
order: 1172
url: "/docs/reference/api/authorization#request-one-time-passcode"
anchor: "request-one-time-passcode"
terms: ["request","time","passcode","documents","endpoint","requests","sent","user","email","password","reset","example","curl","post","http","coder","server","8080","users","content","type","application","json","body","section","codersdk","requestonetimepasscoderequest","tools","ietf","code","samples","parameter","parameters","name","required","description","true","responses","status","meaning"]
hash: "d0b42afed03ff8f3ab7a8ca6d94658f5d10ae04ccbd7dd84dff3cd40f079ee33"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X POST http://coder-server:8080/api/v2/users/otp/request \\\n  -H 'Content-Type: application/json'","chunkId":"reference/api/authorization#request-one-time-passcode"},{"kind":"code","literal":"{\n  \"email\": \"user@example.com\"\n}","chunkId":"reference/api/authorization#request-one-time-passcode"},{"kind":"code","literal":"POST /api/v2/users/otp/request","chunkId":"reference/api/authorization#request-one-time-passcode"},{"kind":"code","literal":"body","chunkId":"reference/api/authorization#request-one-time-passcode"},{"kind":"value","literal":"section-6","chunkId":"reference/api/authorization#request-one-time-passcode"},{"kind":"value","literal":"codersdk.RequestOneTimePasscodeRequest","chunkId":"reference/api/authorization#request-one-time-passcode"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/authorization#request-one-time-passcode"},{"kind":"value","literal":"section-6.3.5","chunkId":"reference/api/authorization#request-one-time-passcode"},{"kind":"value","literal":"6.3.5","chunkId":"reference/api/authorization#request-one-time-passcode"}]
sources: [{"chunkId":"reference/api/authorization#request-one-time-passcode","url":"/docs/reference/api/authorization#request-one-time-passcode","anchor":"request-one-time-passcode"}]
---

Documents the endpoint that requests a one-time passcode be sent to a user's email, used for password reset.
