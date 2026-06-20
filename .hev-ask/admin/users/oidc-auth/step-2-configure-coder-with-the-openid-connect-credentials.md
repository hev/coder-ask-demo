---
id: "admin/users/oidc-auth#step-2-configure-coder-with-the-openid-connect-credentials"
title: "OIDC Authentication"
heading: "Step 2: Configure Coder with the OpenID Connect credentials"
group: "Administration"
order: 621
url: "/docs/admin/users/oidc-auth#step-2-configure-coder-with-the-openid-connect-credentials"
anchor: "step-2-configure-coder-with-the-openid-connect-credentials"
terms: ["step","configure","coder","openid","connect","credentials","oidc","setup","issuer","email","domain","client","secret","deployment","restart","https","corp","g0csp","7qsm","following","environment","variables","coderoidcissuerurl","coderoidcemaildomain","coderoidcclientid","coderoidcclientsecret"]
hash: "0406dd069715626548485577cb49a3d3a1dbc4e1dbc0c106e100c3e6e5c5e41e"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_OIDC_ISSUER_URL=\"https://issuer.corp.com\"\nCODER_OIDC_EMAIL_DOMAIN=\"your-domain-1,your-domain-2\"\nCODER_OIDC_CLIENT_ID=\"533...des\"\nCODER_OIDC_CLIENT_SECRET=\"G0CSP...7qSM\"","chunkId":"admin/users/oidc-auth#step-2-configure-coder-with-the-openid-connect-credentials"}]
sources: [{"chunkId":"admin/users/oidc-auth#step-2-configure-coder-with-the-openid-connect-credentials","url":"/docs/admin/users/oidc-auth#step-2-configure-coder-with-the-openid-connect-credentials","anchor":"step-2-configure-coder-with-the-openid-connect-credentials"}]
---

Step two of OIDC setup: set the issuer URL, email domain, client ID, and client secret on the Coder deployment and restart.
