---
id: "admin/users/oidc-auth/refresh-tokens"
title: "Configure OIDC refresh tokens"
heading: null
group: "Administration"
order: 637
url: "/docs/admin/users/oidc-auth/refresh-tokens"
anchor: null
terms: ["explains","oidc","refresh","tokens","keep","user","sessions","alive","past","access","token","expiry","commonly","hour","warns","misconfiguration","causes","frequent","authentication","gives","provider","specific","setup","azure","google","keycloak","pingfederate","requiring","users","back","once","afterward","coder","scopes","openid","profile","email","offline","auth","params"]
hash: "7d238e0f7b3ee5aebd450e50e37e7da53cc640d750ddc440e83ee4061d379211"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_OIDC_SCOPES=openid,profile,email,offline_access","chunkId":"admin/users/oidc-auth/refresh-tokens"},{"kind":"code","literal":"CODER_OIDC_SCOPES=openid,profile,email\nCODER_OIDC_AUTH_URL_PARAMS='{\"access_type\": \"offline\", \"prompt\": \"consent\"}'","chunkId":"admin/users/oidc-auth/refresh-tokens"},{"kind":"code","literal":"CODER_OIDC_SCOPES=openid,profile,email,offline_access\nCODER_OIDC_AUTH_URL_PARAMS='{\"access_type\":\"offline\"}'","chunkId":"admin/users/oidc-auth/refresh-tokens"},{"kind":"code","literal":"No","chunkId":"admin/users/oidc-auth/refresh-tokens"},{"kind":"code","literal":"offline_access","chunkId":"admin/users/oidc-auth/refresh-tokens"},{"kind":"code","literal":"openid","chunkId":"admin/users/oidc-auth/refresh-tokens"},{"kind":"code","literal":"profile","chunkId":"admin/users/oidc-auth/refresh-tokens"},{"kind":"code","literal":"email","chunkId":"admin/users/oidc-auth/refresh-tokens"},{"kind":"code","literal":"prompt","chunkId":"admin/users/oidc-auth/refresh-tokens"},{"kind":"code","literal":"consent","chunkId":"admin/users/oidc-auth/refresh-tokens"},{"kind":"code","literal":"CODER_OIDC_AUTH_URL_PARAMS","chunkId":"admin/users/oidc-auth/refresh-tokens"},{"kind":"code","literal":"access_type","chunkId":"admin/users/oidc-auth/refresh-tokens"},{"kind":"code","literal":"online","chunkId":"admin/users/oidc-auth/refresh-tokens"},{"kind":"code","literal":"offline","chunkId":"admin/users/oidc-auth/refresh-tokens"},{"kind":"code","literal":"refresh_token","chunkId":"admin/users/oidc-auth/refresh-tokens"},{"kind":"flag","literal":"--oidc-auth-url-params","chunkId":"admin/users/oidc-auth/refresh-tokens"},{"kind":"flag","literal":"--oidc-scopes","chunkId":"admin/users/oidc-auth/refresh-tokens"},{"kind":"value","literal":"learn.microsoft.com","chunkId":"admin/users/oidc-auth/refresh-tokens"},{"kind":"value","literal":"docs.pingidentity.com","chunkId":"admin/users/oidc-auth/refresh-tokens"},{"kind":"value","literal":"12.2","chunkId":"admin/users/oidc-auth/refresh-tokens"}]
sources: [{"chunkId":"admin/users/oidc-auth/refresh-tokens","url":"/docs/admin/users/oidc-auth/refresh-tokens","anchor":null}]
---

Explains that OIDC refresh tokens keep user sessions alive past access-token expiry (commonly one hour), warns that misconfiguration causes frequent re-authentication, and gives provider-specific setup for Azure AD, Google, Keycloak, and PingFederate, each requiring users to log out and back in once afterward.
