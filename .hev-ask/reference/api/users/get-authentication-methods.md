---
id: "reference/api/users#get-authentication-methods"
title: "Users"
heading: "Get authentication methods"
group: "Reference"
order: 1972
url: "/docs/reference/api/users#get-authentication-methods"
anchor: "get-authentication-methods"
terms: ["authentication","methods","returns","login","deployment","enabled","example","request","curl","http","coder","server","8080","users","authmethods","accept","application","json","session","token","github","default","provider","configured","true","oidc","iconurl","string","signintext","password","terms","service","section","tools","ietf","codersdk","code","samples","apikey","responses"]
hash: "3963211bc108d3611bea8980ef06bec1eba6a4c182151170c9e5d29e1c512d38"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/authmethods \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#get-authentication-methods"},{"kind":"code","literal":"{\n  \"github\": {\n    \"default_provider_configured\": true,\n    \"enabled\": true\n  },\n  \"oidc\": {\n    \"enabled\": true,\n    \"iconUrl\": \"string\",\n    \"signInText\": \"string\"\n  },\n  \"password\": {\n    \"enabled\": true\n  },\n  \"terms_of_service_url\": \"string\"\n}","chunkId":"reference/api/users#get-authentication-methods"},{"kind":"code","literal":"GET /api/v2/users/authmethods","chunkId":"reference/api/users#get-authentication-methods"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#get-authentication-methods"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#get-authentication-methods"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#get-authentication-methods"},{"kind":"value","literal":"codersdk.AuthMethods","chunkId":"reference/api/users#get-authentication-methods"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#get-authentication-methods"}]
sources: [{"chunkId":"reference/api/users#get-authentication-methods","url":"/docs/reference/api/users#get-authentication-methods","anchor":"get-authentication-methods"}]
---

Returns which login/authentication methods the deployment has enabled.
