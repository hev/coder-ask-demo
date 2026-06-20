---
id: "admin/external-auth#pkce-support"
title: "External Authentication"
heading: "PKCE Support"
group: "Administration"
order: 97
url: "/docs/admin/external-auth#pkce-support"
anchor: "pkce-support"
terms: ["pkce","support","explains","coder","supports","acting","oauth","client","external","identity","providers","generally","assuming","s256","challenge","method","notes","manually","enabled","disabled","configuration","enable","recommended","supported","auth","methods","disable","entirely","none","datatracker","ietf","proof","code","exchange","security","extension","prevents","authorization","interception","attacks"]
hash: "0d4eb7c93215a2036b6081f1db01bb288fbe33e8904ad618bf7e18b226c2401f"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# Enable PKCE with S256 (recommended when supported)\nCODER_EXTERNAL_AUTH_0_PKCE_METHODS=\"S256\"\n\n# Disable PKCE entirely\nCODER_EXTERNAL_AUTH_0_PKCE_METHODS=\"none\"","chunkId":"admin/external-auth#pkce-support"},{"kind":"value","literal":"datatracker.ietf.org","chunkId":"admin/external-auth#pkce-support"},{"kind":"value","literal":"2.0","chunkId":"admin/external-auth#pkce-support"}]
sources: [{"chunkId":"admin/external-auth#pkce-support","url":"/docs/admin/external-auth#pkce-support","anchor":"pkce-support"}]
---

Explains that Coder supports PKCE when acting as an OAuth client to external identity providers, generally assuming the S256 challenge method, and notes that PKCE can be manually enabled or disabled via configuration.
