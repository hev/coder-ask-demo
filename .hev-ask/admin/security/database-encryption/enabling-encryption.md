---
id: "admin/security/database-encryption#enabling-encryption"
title: "Database Encryption"
heading: "Enabling encryption"
group: "Administration"
order: 353
url: "/docs/admin/security/database-encryption#enabling-encryption"
anchor: "enabling-encryption"
terms: ["enabling","encryption","describes","enable","back","database","generate","store","base64","encoded","random","supply","coder","configuration","restart","server","encrypts","data","notes","does","encrypt","existing","requires","rotation","urandom","count","kubectl","create","secret","generic","external","token","keys","literal","name","valuefrom","secretkeyref","postgres","builtin","values"]
hash: "662295a797067bdc8a4deecc6cff8aa3946307ec3cf5a9826ae6d2ecfe171438"
mode: "agent-primary"
facts: [{"kind":"code","literal":"dd if=/dev/urandom bs=32 count=1 | base64","chunkId":"admin/security/database-encryption#enabling-encryption"},{"kind":"code","literal":"kubectl create secret generic coder-external-token-encryption-keys --from-literal=keys=\u003ckey\u003e","chunkId":"admin/security/database-encryption#enabling-encryption"},{"kind":"code","literal":"coder:\n  env:\n    [...]\n    - name: CODER_EXTERNAL_TOKEN_ENCRYPTION_KEYS\n      valueFrom:\n        secretKeyRef:\n          name: coder-external-token-encryption-keys\n          key: keys","chunkId":"admin/security/database-encryption#enabling-encryption"},{"kind":"code","literal":"coder server postgres-builtin-url","chunkId":"admin/security/database-encryption#enabling-encryption"},{"kind":"code","literal":"CODER_EXTERNAL_TOKEN_ENCRYPTION_KEYS","chunkId":"admin/security/database-encryption#enabling-encryption"},{"kind":"code","literal":"values.yaml","chunkId":"admin/security/database-encryption#enabling-encryption"}]
sources: [{"chunkId":"admin/security/database-encryption#enabling-encryption","url":"/docs/admin/security/database-encryption#enabling-encryption","anchor":"enabling-encryption"}]
---

Describes how to enable encryption: back up the database, generate and store a base64-encoded random key, supply it to the Coder configuration, and restart so the server encrypts new data. Notes that enabling does not encrypt existing data, which requires key rotation.
