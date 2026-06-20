---
id: "admin/security/database-encryption#how-it-works"
title: "Database Encryption"
heading: "How it works"
group: "Administration"
order: 354
url: "/docs/admin/security/database-encryption#how-it-works"
anchor: "how-it-works"
terms: ["works","explains","mechanism","first","configured","encrypts","decrypts","while","additional","keys","decrypt","only","enabling","rotation","without","invalidating","tokens","lists","database","fields","encrypted","describes","columns","tracking","table","referential","integrity","revocation","user","links","oauth","access","token","refresh","external","auth","crypto","secret","secrets","value"]
hash: "f7e5215366045399740e56cc0da7d6640bdee87ba3e5763df31407f8b5792c6d"
mode: "agent-primary"
facts: [{"kind":"code","literal":"user_links.oauth_access_token","chunkId":"admin/security/database-encryption#how-it-works"},{"kind":"code","literal":"user_links.oauth_refresh_token","chunkId":"admin/security/database-encryption#how-it-works"},{"kind":"code","literal":"external_auth_links.oauth_access_token","chunkId":"admin/security/database-encryption#how-it-works"},{"kind":"code","literal":"external_auth_links.oauth_refresh_token","chunkId":"admin/security/database-encryption#how-it-works"},{"kind":"code","literal":"crypto_keys.secret","chunkId":"admin/security/database-encryption#how-it-works"},{"kind":"code","literal":"user_secrets.value","chunkId":"admin/security/database-encryption#how-it-works"},{"kind":"code","literal":"$C","chunkId":"admin/security/database-encryption#how-it-works"},{"kind":"code","literal":"$C_key_id","chunkId":"admin/security/database-encryption#how-it-works"},{"kind":"code","literal":"dbcrypt_keys","chunkId":"admin/security/database-encryption#how-it-works"},{"kind":"code","literal":"revoked_key_id","chunkId":"admin/security/database-encryption#how-it-works"},{"kind":"flag","literal":"--external-token-encryption-keys","chunkId":"admin/security/database-encryption#how-it-works"},{"kind":"value","literal":"AES-256-GCM","chunkId":"admin/security/database-encryption#how-it-works"},{"kind":"value","literal":"SHA-256","chunkId":"admin/security/database-encryption#how-it-works"}]
sources: [{"chunkId":"admin/security/database-encryption#how-it-works","url":"/docs/admin/security/database-encryption#how-it-works","anchor":"how-it-works"}]
---

Explains the mechanism: the first configured key encrypts and decrypts while additional keys decrypt only, enabling rotation without invalidating tokens. Lists the database fields that are encrypted, and describes the key-id columns and key-tracking table used for referential integrity and revocation.
