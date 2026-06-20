---
id: "reference/api/users#activate-user-account"
title: "Users"
heading: "Activate user account"
group: "Reference"
order: 1960
url: "/docs/reference/api/users#activate-user-account"
anchor: "activate-user-account"
terms: ["activate","user","account","reactivates","previously","suspended","example","request","curl","http","coder","server","8080","users","status","accept","application","json","session","token","section","tools","ietf","codersdk","code","samples","apikey","parameters","name","type","required","description","path","string","true","responses","response","avatarurl","createdat","2019"]
hash: "826707407871ec304abd2acb89baec1048399992e7939c42f1331a008dffaa67"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X PUT http://coder-server:8080/api/v2/users/{user}/status/activate \\\n  -H 'Accept: application/json' \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#activate-user-account"},{"kind":"code","literal":"PUT /api/v2/users/{user}/status/activate","chunkId":"reference/api/users#activate-user-account"},{"kind":"code","literal":"user","chunkId":"reference/api/users#activate-user-account"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#activate-user-account"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#activate-user-account"},{"kind":"value","literal":"section-6.3.1","chunkId":"reference/api/users#activate-user-account"},{"kind":"value","literal":"codersdk.User","chunkId":"reference/api/users#activate-user-account"},{"kind":"value","literal":"6.3.1","chunkId":"reference/api/users#activate-user-account"}]
sources: [{"chunkId":"reference/api/users#activate-user-account","url":"/docs/reference/api/users#activate-user-account","anchor":"activate-user-account"}]
---

Reactivates a previously suspended user account.
