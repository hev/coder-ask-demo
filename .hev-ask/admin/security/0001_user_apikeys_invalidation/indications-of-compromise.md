---
id: "admin/security/0001_user_apikeys_invalidation#indications-of-compromise"
title: "API Tokens of deleted users not invalidated"
heading: "Indications of Compromise"
group: "Administration"
order: 342
url: "/docs/admin/security/0001_user_apikeys_invalidation#indications-of-compromise"
anchor: "indications-of-compromise"
terms: ["indications","compromise","explains","check","querying","database","before","upgrade","against","backup","find","deleted","users","whose","keys","were","after","deletion","notes","automatically","purges","affected","audit","logs","reveal","actions","taken","those","select","email","updated","last","left","join","user","rows","coder","automated","remediation","steps"]
hash: "b29d367f1d7814058333bca94ed841bc4f2abdfd52ade3c739a55bab26bf875c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"SELECT\n  users.email,\n  users.updated_at,\n  api_keys.id,\n  api_keys.last_used\nFROM\n  users\nLEFT JOIN\n  api_keys\nON\n  api_keys.user_id = users.id\nWHERE\n  users.deleted\nAND\n  api_keys.last_used \u003e users.updated_at\n;","chunkId":"admin/security/0001_user_apikeys_invalidation#indications-of-compromise"},{"kind":"code","literal":"-----\n(0 rows)","chunkId":"admin/security/0001_user_apikeys_invalidation#indications-of-compromise"},{"kind":"code","literal":"email:$USER_EMAIL","chunkId":"admin/security/0001_user_apikeys_invalidation#indications-of-compromise"},{"kind":"value","literal":"i.e","chunkId":"admin/security/0001_user_apikeys_invalidation#indications-of-compromise"},{"kind":"value","literal":"coder.com","chunkId":"admin/security/0001_user_apikeys_invalidation#indications-of-compromise"}]
sources: [{"chunkId":"admin/security/0001_user_apikeys_invalidation#indications-of-compromise","url":"/docs/admin/security/0001_user_apikeys_invalidation#indications-of-compromise","anchor":"indications-of-compromise"}]
---

Explains how to check for compromise by querying the database (before upgrade or against a pre-upgrade backup) to find deleted users whose API keys were used after deletion. Notes the upgrade automatically purges affected keys, and that Audit Logs can reveal actions taken by those users.
