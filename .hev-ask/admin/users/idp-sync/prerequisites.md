---
id: "admin/users/idp-sync#prerequisites"
title: "IdP Sync"
heading: "Prerequisites"
group: "Administration"
order: 609
url: "/docs/admin/users/idp-sync#prerequisites"
anchor: "prerequisites"
terms: ["prerequisites","explains","confirm","oidc","provider","actually","sending","expected","claims","visiting","user","debug","endpoint","owner","checking","token","userinfo","notes","groups","claim","different","name","such","memberof","roles","https","coder","example","username","link","info","openid","sends","visit","following","account","should","field","either","idtokenclaims"]
hash: "5f5217c8fab633f214ea436ef2dfd31888e83985c2e160fcf6f552915a2bca29"
mode: "agent-primary"
facts: [{"kind":"code","literal":"https://[coder.example.com]/api/v2/debug/[your-username]/debug-link","chunkId":"admin/users/idp-sync#prerequisites"},{"kind":"code","literal":"Owner","chunkId":"admin/users/idp-sync#prerequisites"},{"kind":"code","literal":"id_token_claims","chunkId":"admin/users/idp-sync#prerequisites"},{"kind":"code","literal":"user_info_claims","chunkId":"admin/users/idp-sync#prerequisites"},{"kind":"code","literal":"groups","chunkId":"admin/users/idp-sync#prerequisites"},{"kind":"code","literal":"memberOf","chunkId":"admin/users/idp-sync#prerequisites"},{"kind":"code","literal":"roles","chunkId":"admin/users/idp-sync#prerequisites"},{"kind":"value","literal":"openid.net","chunkId":"admin/users/idp-sync#prerequisites"}]
sources: [{"chunkId":"admin/users/idp-sync#prerequisites","url":"/docs/admin/users/idp-sync#prerequisites","anchor":"prerequisites"}]
---

Explains how to confirm the OIDC provider is actually sending the expected claims by visiting a per-user debug endpoint as an Owner and checking the ID-token and userinfo claims. Notes that the groups claim may have a different name such as memberOf or roles.
