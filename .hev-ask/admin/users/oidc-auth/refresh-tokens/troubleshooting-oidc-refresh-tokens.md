---
id: "admin/users/oidc-auth/refresh-tokens#troubleshooting-oidc-refresh-tokens"
title: "Configure OIDC refresh tokens"
heading: "Troubleshooting OIDC Refresh Tokens"
group: "Administration"
order: 639
url: "/docs/admin/users/oidc-auth/refresh-tokens#troubleshooting-oidc-refresh-tokens"
anchor: "troubleshooting-oidc-refresh-tokens"
terms: ["troubleshooting","oidc","refresh","tokens","symptoms","users","logged","frequently","usually","missing","scope","auth","parameters","working","after","config","change","existing","sessions","lack","stored","both","cases","centers","correct","provider","configuration","having","back","offline","access","type","coder","scopes","failed","renew","token","experience","session","timeouts"]
hash: "fa6b6cdb2bbb52b05028addb93832981dcaae63a44ab50f2b02c980d8c5e72de"
mode: "agent-primary"
facts: [{"kind":"code","literal":"offline_access","chunkId":"admin/users/oidc-auth/refresh-tokens#troubleshooting-oidc-refresh-tokens"},{"kind":"code","literal":"\"access_type\": \"offline\"","chunkId":"admin/users/oidc-auth/refresh-tokens#troubleshooting-oidc-refresh-tokens"},{"kind":"code","literal":"CODER_OIDC_SCOPES","chunkId":"admin/users/oidc-auth/refresh-tokens#troubleshooting-oidc-refresh-tokens"},{"kind":"code","literal":"failed to renew OIDC token","chunkId":"admin/users/oidc-auth/refresh-tokens#troubleshooting-oidc-refresh-tokens"}]
sources: [{"chunkId":"admin/users/oidc-auth/refresh-tokens#troubleshooting-oidc-refresh-tokens","url":"/docs/admin/users/oidc-auth/refresh-tokens#troubleshooting-oidc-refresh-tokens","anchor":"troubleshooting-oidc-refresh-tokens"}]
---

Troubleshooting refresh tokens for two symptoms: users logged out too frequently (usually missing scope or auth parameters, or users who have not re-logged in), and refresh tokens not working after a config change (existing sessions lack stored refresh tokens). The fix in both cases centers on correct provider configuration and having users log out and back in.
