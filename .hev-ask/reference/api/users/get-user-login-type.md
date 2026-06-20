---
id: "reference/api/users#get-user-login-type"
title: "Users"
heading: "Get user login type"
group: "Reference"
order: 1981
url: "/docs/reference/api/users#get-user-login-type"
anchor: "get-user-login-type"
terms: ["user","login","type","returns","such","password","oidc","configured","example","request","curl","http","coder","server","8080","users","accept","application","json","session","token","section","tools","ietf","codersdk","userlogintype","code","samples","apikey","parameters","name","required","description","path","string","true","responses","response","logintype","status"]
hash: "dd41816b92c151acb51ab73d2896cbc1d074d1d1f6af9a0b2eef98b0b8fe4ae8"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/{user}/login-type \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#get-user-login-type"},{"kind":"code","literal":"{\n  \"login_type\": \"\"\n}","chunkId":"reference/api/users#get-user-login-type"},{"kind":"code","literal":"GET /api/v2/users/{user}/login-type","chunkId":"reference/api/users#get-user-login-type"},{"kind":"code","literal":"user","chunkId":"reference/api/users#get-user-login-type"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#get-user-login-type"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#get-user-login-type"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#get-user-login-type"},{"kind":"value","literal":"codersdk.UserLoginType","chunkId":"reference/api/users#get-user-login-type"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#get-user-login-type"}]
sources: [{"chunkId":"reference/api/users#get-user-login-type","url":"/docs/reference/api/users#get-user-login-type","anchor":"get-user-login-type"}]
---

Returns the login type (such as password or OIDC) configured for a user.
