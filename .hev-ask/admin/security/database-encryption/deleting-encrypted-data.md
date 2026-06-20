---
id: "admin/security/database-encryption#deleting-encrypted-data"
title: "Database Encryption"
heading: "Deleting Encrypted Data"
group: "Administration"
order: 351
url: "/docs/admin/security/database-encryption#deleting-encrypted-data"
anchor: "deleting-encrypted-data"
terms: ["deleting","encrypted","data","walks","through","destructive","procedure","delete","back","database","stop","server","instances","command","remove","tokens","revoke","keys","configuration","restart","secret","store","coder","dbcrypt","external","token","encryption","caution","operation","perform","following","actions","ensure","valid","backup","skip","step","active","coderd","prevent"]
hash: "f6a5cf1beaaed3141837084a30927a5c90812d36a31d43981b95624b9ea3d6cd"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder server dbcrypt delete","chunkId":"admin/security/database-encryption#deleting-encrypted-data"},{"kind":"flag","literal":"--external-token-encryption-keys","chunkId":"admin/security/database-encryption#deleting-encrypted-data"}]
sources: [{"chunkId":"admin/security/database-encryption#deleting-encrypted-data","url":"/docs/admin/security/database-encryption#deleting-encrypted-data","anchor":"deleting-encrypted-data"}]
---

Walks through the destructive procedure to delete all encrypted data: back up the database, stop all server instances, run the delete command to remove encrypted tokens and revoke keys, remove the keys from configuration, restart, and then delete the keys from the secret store.
