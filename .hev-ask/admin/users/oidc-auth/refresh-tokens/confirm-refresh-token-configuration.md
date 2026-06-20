---
id: "admin/users/oidc-auth/refresh-tokens#confirm-refresh-token-configuration"
title: "Configure OIDC refresh tokens"
heading: "Confirm refresh token configuration"
group: "Administration"
order: 638
url: "/docs/admin/users/oidc-auth/refresh-tokens#confirm-refresh-token-configuration"
anchor: "confirm-refresh-token-configuration"
terms: ["confirm","refresh","token","configuration","describes","verify","tokens","working","required","scope","auth","parameters","present","provider","specific","checks","azure","google","keycloak","pingfederate","users","stay","logged","past","access","expiry","watch","logs","renewal","failures","offline","type","hash","grantedscopes","grant","types","admin","oauth","clients","failed"]
hash: "f7386c29cbd29214afcd71023c12e4c55b469030c9c31e5e16778551cdde9713"
mode: "agent-primary"
facts: [{"kind":"code","literal":"offline_access","chunkId":"admin/users/oidc-auth/refresh-tokens#confirm-refresh-token-configuration"},{"kind":"code","literal":"\"access_type\": \"offline\"","chunkId":"admin/users/oidc-auth/refresh-tokens#confirm-refresh-token-configuration"},{"kind":"code","literal":"id_token","chunkId":"admin/users/oidc-auth/refresh-tokens#confirm-refresh-token-configuration"},{"kind":"code","literal":"rt_hash","chunkId":"admin/users/oidc-auth/refresh-tokens#confirm-refresh-token-configuration"},{"kind":"code","literal":"grantedScopes","chunkId":"admin/users/oidc-auth/refresh-tokens#confirm-refresh-token-configuration"},{"kind":"code","literal":"refresh_token","chunkId":"admin/users/oidc-auth/refresh-tokens#confirm-refresh-token-configuration"},{"kind":"code","literal":"grant_types","chunkId":"admin/users/oidc-auth/refresh-tokens#confirm-refresh-token-configuration"},{"kind":"code","literal":"/pf-admin-api/v1/oauth/clients/{id}","chunkId":"admin/users/oidc-auth/refresh-tokens#confirm-refresh-token-configuration"},{"kind":"code","literal":"failed to renew OIDC token: token has expired","chunkId":"admin/users/oidc-auth/refresh-tokens#confirm-refresh-token-configuration"},{"kind":"value","literal":"jwt.ms","chunkId":"admin/users/oidc-auth/refresh-tokens#confirm-refresh-token-configuration"}]
sources: [{"chunkId":"admin/users/oidc-auth/refresh-tokens#confirm-refresh-token-configuration","url":"/docs/admin/users/oidc-auth/refresh-tokens#confirm-refresh-token-configuration","anchor":"confirm-refresh-token-configuration"}]
---

Describes how to verify refresh tokens are working: confirm the required scope or auth parameters are present, run provider-specific checks (Azure AD, Google, Keycloak, PingFederate), confirm users stay logged in past access-token expiry, and watch the logs for token-renewal failures.
