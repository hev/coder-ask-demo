---
id: "admin/security/database-encryption#rotating-keys"
title: "Database Encryption"
heading: "Rotating keys"
group: "Administration"
order: 356
url: "/docs/admin/security/database-encryption#rotating-keys"
anchor: "rotating-keys"
terms: ["rotating","keys","describes","rotation","procedure","generate","place","first","list","becomes","active","encryption","while","still","decrypt","restart","encrypt","existing","fields","rotate","command","during","maintenance","window","remove","delete","apiversion","kind","secret","type","opaque","metadata","name","coder","external","token","namespace","data","key1","key2"]
hash: "85ea1c38e7fc2a671b92c138e18baea20cf8e384962ea8a8435a841b6ffe1f1f"
mode: "agent-primary"
facts: [{"kind":"code","literal":"apiVersion: v1\nkind: Secret\ntype: Opaque\nmetadata:\n  name: coder-external-token-encryption-keys\n  namespace: coder-namespace\ndata:\n  keys: \u003cnew-key\u003e,\u003cold-key1\u003e,\u003cold-key2\u003e,...","chunkId":"admin/security/database-encryption#rotating-keys"},{"kind":"code","literal":"coder server dbcrypt rotate","chunkId":"admin/security/database-encryption#rotating-keys"},{"kind":"code","literal":"coder server postgres-builtin-url","chunkId":"admin/security/database-encryption#rotating-keys"},{"kind":"flag","literal":"--external-token-encryption-keys","chunkId":"admin/security/database-encryption#rotating-keys"}]
sources: [{"chunkId":"admin/security/database-encryption#rotating-keys","url":"/docs/admin/security/database-encryption#rotating-keys","anchor":"rotating-keys"}]
---

Describes the key rotation procedure: generate a new key, place it first in the key list so it becomes the active encryption key while old keys still decrypt, restart, re-encrypt existing fields with the rotate command during a maintenance window, then remove and delete the old key.
