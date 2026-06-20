---
id: "reference/api/git#get-external-auth-device-by-id"
title: "Git"
heading: "Get external auth device by ID"
group: "Reference"
order: 1315
url: "/docs/reference/api/git#get-external-auth-device-by-id"
anchor: "get-external-auth-device-by-id"
terms: ["external","auth","device","returns","flow","details","user","code","verification","polling","interval","authenticating","against","provider","example","request","curl","http","coder","server","8080","externalauth","accept","application","json","session","token","string","expires","section","tools","ietf","codersdk","externalauthdevice","samples","apikey","parameters","name","type","required"]
hash: "af392f1868c4b759c67e873b3b8a9bcfb1d5d2e54c1f896dd978ab1ee6fb4314"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/external-auth/{externalauth}/device \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/git#get-external-auth-device-by-id"},{"kind":"code","literal":"{\n  \"device_code\": \"string\",\n  \"expires_in\": 0,\n  \"interval\": 0,\n  \"user_code\": \"string\",\n  \"verification_uri\": \"string\"\n}","chunkId":"reference/api/git#get-external-auth-device-by-id"},{"kind":"code","literal":"GET /api/v2/external-auth/{externalauth}/device","chunkId":"reference/api/git#get-external-auth-device-by-id"},{"kind":"code","literal":"externalauth","chunkId":"reference/api/git#get-external-auth-device-by-id"},{"kind":"value","literal":"section-6","chunkId":"reference/api/git#get-external-auth-device-by-id"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/git#get-external-auth-device-by-id"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/git#get-external-auth-device-by-id"},{"kind":"value","literal":"codersdk.ExternalAuthDevice","chunkId":"reference/api/git#get-external-auth-device-by-id"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/git#get-external-auth-device-by-id"}]
sources: [{"chunkId":"reference/api/git#get-external-auth-device-by-id","url":"/docs/reference/api/git#get-external-auth-device-by-id","anchor":"get-external-auth-device-by-id"}]
---

Returns device flow details (user code, verification URI, polling interval) for authenticating against a git provider.
