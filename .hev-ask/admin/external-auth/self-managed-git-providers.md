---
id: "admin/external-auth#self-managed-git-providers"
title: "External Authentication"
heading: "Self-managed Git providers"
group: "Administration"
order: 98
url: "/docs/admin/external-auth#self-managed-git-providers"
anchor: "self-managed-git-providers"
terms: ["self","managed","providers","notes","provider","deployments","should","custom","authorization","token","revoke","validate","urls","regex","variable","must","domain","coder","external","auth","https","github","example","oauth","authorize","info","company","authentication","coderexternalauth0authurl","coderexternalauth0tokenurl","coderexternalauth0revokeurl","coderexternalauth0validateurl","coderexternalauth0regex","note"]
hash: "a465c4f5d368149e63ae4abf69fc98712cfb475c799950a2c55de5f2078b63a1"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_EXTERNAL_AUTH_0_AUTH_URL=\"https://github.example.com/oauth/authorize\"\nCODER_EXTERNAL_AUTH_0_TOKEN_URL=\"https://github.example.com/oauth/token\"\nCODER_EXTERNAL_AUTH_0_REVOKE_URL=\"https://github.example.com/oauth/revoke\"\nCODER_EXTERNAL_AUTH_0_VALIDATE_URL=\"https://example.com/oauth/token/info\"\nCODER_EXTERNAL_AUTH_0_REGEX=github\\.company\\.com","chunkId":"admin/external-auth#self-managed-git-providers"},{"kind":"code","literal":"REGEX","chunkId":"admin/external-auth#self-managed-git-providers"}]
sources: [{"chunkId":"admin/external-auth#self-managed-git-providers","url":"/docs/admin/external-auth#self-managed-git-providers","anchor":"self-managed-git-providers"}]
---

Notes that self-managed Git provider deployments should use custom authorization, token, revoke, and validate URLs, and that a regex variable must be set when using a custom Git domain.
