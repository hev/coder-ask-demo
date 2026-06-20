---
id: "admin/security/database-encryption#disabling-encryption"
title: "Database Encryption"
heading: "Disabling encryption"
group: "Administration"
order: 352
url: "/docs/admin/security/database-encryption#disabling-encryption"
anchor: "disabling-encryption"
terms: ["disabling","encryption","explains","disable","backing","stopping","server","running","decrypt","command","tokens","revoke","keys","removing","configuration","restarting","highlights","uses","distinct","environment","variable","prevent","accidental","decryption","coder","dbcrypt","external","token","perform","following","actions","ensure","valid","backup","database","skip","step","stop","active","coderd"]
hash: "00340a2868daba05a7bfd27eaf1fc314950d5e927e32569495e5f86c7481f757"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder server dbcrypt decrypt","chunkId":"admin/security/database-encryption#disabling-encryption"},{"kind":"code","literal":"decrypt","chunkId":"admin/security/database-encryption#disabling-encryption"},{"kind":"code","literal":"--keys","chunkId":"admin/security/database-encryption#disabling-encryption"},{"kind":"code","literal":"CODER_EXTERNAL_TOKEN_ENCRYPTION_DECRYPT_KEYS","chunkId":"admin/security/database-encryption#disabling-encryption"},{"kind":"code","literal":"CODER_EXTERNAL_TOKEN_ENCRYPTION_KEYS","chunkId":"admin/security/database-encryption#disabling-encryption"},{"kind":"flag","literal":"--external-token-encryption-keys","chunkId":"admin/security/database-encryption#disabling-encryption"}]
sources: [{"chunkId":"admin/security/database-encryption#disabling-encryption","url":"/docs/admin/security/database-encryption#disabling-encryption","anchor":"disabling-encryption"}]
---

Explains how to disable encryption by backing up, stopping the server, running the decrypt command to decrypt tokens and revoke keys, removing keys from configuration, and restarting. Highlights that the decrypt command uses a distinct environment variable to prevent accidental decryption.
