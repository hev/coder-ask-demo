---
id: "reference/api/users#suspend-user-account"
title: "Users"
heading: "Suspend user account"
group: "Reference"
order: 1990
url: "/docs/reference/api/users#suspend-user-account"
anchor: "suspend-user-account"
terms: ["suspend","user","account","suspends","blocking","sign","until","reactivated","example","request","curl","http","coder","server","8080","users","status","accept","application","json","session","token","section","tools","ietf","codersdk","code","samples","apikey","parameters","name","type","required","description","path","string","true","responses","response","avatarurl"]
hash: "403d1880af3462c429edc5ed68e45941bf1f9899e07b99a836bce09939ed8624"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/users/{user}/status/suspend \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#suspend-user-account"},{"kind":"code","literal":"PUT /api/v2/users/{user}/status/suspend","chunkId":"reference/api/users#suspend-user-account"},{"kind":"code","literal":"user","chunkId":"reference/api/users#suspend-user-account"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#suspend-user-account"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#suspend-user-account"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#suspend-user-account"},{"kind":"value","literal":"codersdk.User","chunkId":"reference/api/users#suspend-user-account"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#suspend-user-account"}]
sources: [{"chunkId":"reference/api/users#suspend-user-account","url":"/docs/reference/api/users#suspend-user-account","anchor":"suspend-user-account"}]
---

Suspends a user account, blocking sign-in until reactivated.
