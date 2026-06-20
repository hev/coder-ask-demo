---
id: "admin/users/oidc-auth#oidc-claims"
title: "OIDC Authentication"
heading: "OIDC Claims"
group: "Administration"
order: 617
url: "/docs/admin/users/oidc-auth#oidc-claims"
anchor: "oidc-claims"
terms: ["oidc","claims","describes","coder","merges","token","userinfo","first","login","create","look","user","control","email","verification","username","covers","troubleshooting","filtering","optionally","ignoring","endpoint","fallback","behavior","fields","missing","ignore","verified","true","filter","field","preferred","example","logs","time","merge","both","obtained","hitting","upstream"]
hash: "cbf42305b35e0cae76f6adea26b77f4cbf1a9468497e442f203a31b2beeaa726"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_OIDC_IGNORE_EMAIL_VERIFIED=true","chunkId":"admin/users/oidc-auth#oidc-claims"},{"kind":"code","literal":"userinfo","chunkId":"admin/users/oidc-auth#oidc-claims"},{"kind":"code","literal":"CODER_LOG_FILTER=\".*got oidc claims.*\"","chunkId":"admin/users/oidc-auth#oidc-claims"},{"kind":"code","literal":"got oidc claims","chunkId":"admin/users/oidc-auth#oidc-claims"},{"kind":"code","literal":"CODER_OIDC_IGNORE_USERINFO=true","chunkId":"admin/users/oidc-auth#oidc-claims"},{"kind":"code","literal":"email","chunkId":"admin/users/oidc-auth#oidc-claims"},{"kind":"code","literal":"CODER_OIDC_EMAIL_FIELD","chunkId":"admin/users/oidc-auth#oidc-claims"},{"kind":"code","literal":"username","chunkId":"admin/users/oidc-auth#oidc-claims"},{"kind":"code","literal":"email_verified","chunkId":"admin/users/oidc-auth#oidc-claims"},{"kind":"code","literal":"true","chunkId":"admin/users/oidc-auth#oidc-claims"},{"kind":"code","literal":"preferred_username","chunkId":"admin/users/oidc-auth#oidc-claims"},{"kind":"code","literal":"CODER_OIDC_USERNAME_FIELD","chunkId":"admin/users/oidc-auth#oidc-claims"},{"kind":"code","literal":"example@coder.com","chunkId":"admin/users/oidc-auth#oidc-claims"},{"kind":"code","literal":"example","chunkId":"admin/users/oidc-auth#oidc-claims"},{"kind":"value","literal":"e.g","chunkId":"admin/users/oidc-auth#oidc-claims"}]
sources: [{"chunkId":"admin/users/oidc-auth#oidc-claims","url":"/docs/admin/users/oidc-auth#oidc-claims","anchor":"oidc-claims"}]
---

Describes how Coder merges ID-token and userinfo claims on first login to create or look up a user, and how to control which claims are used for email, email verification, and username. Covers troubleshooting via log filtering, optionally ignoring the userinfo endpoint, and the fallback behavior when fields are missing.
