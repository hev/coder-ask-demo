---
id: "reference/api/users#get-github-device-auth"
title: "Users"
heading: "Get Github device auth"
group: "Reference"
order: 1974
url: "/docs/reference/api/users#get-github-device-auth"
anchor: "get-github-device-auth"
terms: ["github","device","auth","returns","flow","authentication","details","user","example","request","curl","http","coder","server","8080","users","oauth2","accept","application","json","session","token","code","string","expires","interval","verification","section","tools","ietf","codersdk","externalauthdevice","samples","apikey","responses","response","devicecode","expiresin","usercode","verificationuri"]
hash: "f77393895214642decb6c2b549f35f917d3cd68eb78545553e9ba7e7b7874326"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/oauth2/github/device \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#get-github-device-auth"},{"kind":"code","literal":"{\n  \"device_code\": \"string\",\n  \"expires_in\": 0,\n  \"interval\": 0,\n  \"user_code\": \"string\",\n  \"verification_uri\": \"string\"\n}","chunkId":"reference/api/users#get-github-device-auth"},{"kind":"code","literal":"GET /api/v2/users/oauth2/github/device","chunkId":"reference/api/users#get-github-device-auth"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#get-github-device-auth"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#get-github-device-auth"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#get-github-device-auth"},{"kind":"value","literal":"codersdk.ExternalAuthDevice","chunkId":"reference/api/users#get-github-device-auth"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#get-github-device-auth"}]
sources: [{"chunkId":"reference/api/users#get-github-device-auth","url":"/docs/reference/api/users#get-github-device-auth","anchor":"get-github-device-auth"}]
---

Returns the GitHub device-flow authentication details for the user.
