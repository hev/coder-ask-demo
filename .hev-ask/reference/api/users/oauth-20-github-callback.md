---
id: "reference/api/users#oauth-20-github-callback"
title: "Users"
heading: "OAuth 2.0 GitHub Callback"
group: "Reference"
order: 1987
url: "/docs/reference/api/users#oauth-20-github-callback"
anchor: "oauth-20-github-callback"
terms: ["oauth","github","callback","redirect","endpoint","completes","login","example","request","curl","http","coder","server","8080","users","oauth2","session","token","section","tools","ietf","code","samples","apikey","responses","status","meaning","description","schema","temporary","perform","operation","must","authenticated","learn","more"]
hash: "7a2898638fa2457abbe46636f03c53a2df82d289090a68be216efaa61f07ec8a"
mode: "source-primary"
facts: [{"kind":"code","literal":"# Example request using curl\ncurl -X GET http://coder-server:8080/api/v2/users/oauth2/github/callback \\\n  -H 'Coder-Session-Token: API_KEY'","chunkId":"reference/api/users#oauth-20-github-callback"},{"kind":"code","literal":"GET /api/v2/users/oauth2/github/callback","chunkId":"reference/api/users#oauth-20-github-callback"},{"kind":"value","literal":"section-6","chunkId":"reference/api/users#oauth-20-github-callback"},{"kind":"value","literal":"2.0","chunkId":"reference/api/users#oauth-20-github-callback"},{"kind":"value","literal":"tools.ietf.org","chunkId":"reference/api/users#oauth-20-github-callback"},{"kind":"value","literal":"section-6.4.7","chunkId":"reference/api/users#oauth-20-github-callback"},{"kind":"value","literal":"6.4.7","chunkId":"reference/api/users#oauth-20-github-callback"}]
sources: [{"chunkId":"reference/api/users#oauth-20-github-callback","url":"/docs/reference/api/users#oauth-20-github-callback","anchor":"oauth-20-github-callback"}]
---

The redirect callback endpoint that completes GitHub OAuth login.
