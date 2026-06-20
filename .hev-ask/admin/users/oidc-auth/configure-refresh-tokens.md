---
id: "admin/users/oidc-auth#configure-refresh-tokens"
title: "OIDC Authentication"
heading: "Configure Refresh Tokens"
group: "Administration"
order: 614
url: "/docs/admin/users/oidc-auth#configure-refresh-tokens"
anchor: "configure-refresh-tokens"
terms: ["configure","refresh","tokens","explains","without","users","logged","their","short","lived","oidc","access","token","expires","outlines","general","steps","enable","persistent","sessions","appropriate","scope","auth","parameters","issue","back","once","coder","scopes","openid","profile","email","offline","params","type","prompt","consent","default","typically","expire"]
hash: "6e88d75c34230675f423eec5cb0e87499cdb3b4bcde04caab37844fd866ba3ba"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_OIDC_SCOPES=openid,profile,email,offline_access","chunkId":"admin/users/oidc-auth#configure-refresh-tokens"},{"kind":"code","literal":"CODER_OIDC_SCOPES=openid,profile,email\n   CODER_OIDC_AUTH_URL_PARAMS='{\"access_type\": \"offline\", \"prompt\": \"consent\"}'","chunkId":"admin/users/oidc-auth#configure-refresh-tokens"},{"kind":"code","literal":"offline_access","chunkId":"admin/users/oidc-auth#configure-refresh-tokens"},{"kind":"code","literal":"CODER_OIDC_AUTH_URL_PARAMS","chunkId":"admin/users/oidc-auth#configure-refresh-tokens"}]
sources: [{"chunkId":"admin/users/oidc-auth#configure-refresh-tokens","url":"/docs/admin/users/oidc-auth#configure-refresh-tokens","anchor":"configure-refresh-tokens"}]
---

Explains that without refresh tokens users are logged out when their short-lived OIDC access token expires, and outlines the general steps to enable persistent sessions: add the appropriate scope or auth-URL parameters, configure the IdP to issue refresh tokens, and have users log out and back in once.
