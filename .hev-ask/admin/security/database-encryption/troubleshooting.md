---
id: "admin/security/database-encryption#troubleshooting"
title: "Database Encryption"
heading: "Troubleshooting"
group: "Administration"
order: 357
url: "/docs/admin/security/database-encryption#troubleshooting"
anchor: "troubleshooting"
terms: ["troubleshooting","notes","coder","refuses","start","data","encrypted","unknown","longer","active","keys","advising","operators","verify","their","configured","avoid","revoking","still","also","decryption","fail","written","during","requiring","instances","stopped","before","retrying","detects","stored","database","known","refuse","seeing","behavior","ensure","encryption","provided","correct"]
hash: "7b85e2b4a98c42a822fee1bf19a07e40616c94244793044775be10c1e53cb79a"
mode: "agent-primary"
facts: []
sources: [{"chunkId":"admin/security/database-encryption#troubleshooting","url":"/docs/admin/security/database-encryption#troubleshooting","anchor":"troubleshooting"}]
---

Notes that Coder refuses to start if data was encrypted with unknown or no-longer-active keys, advising operators to verify their configured keys and avoid revoking keys still in use. Also notes decryption can fail if new encrypted data is written during decryption, requiring all instances to be stopped before retrying.
