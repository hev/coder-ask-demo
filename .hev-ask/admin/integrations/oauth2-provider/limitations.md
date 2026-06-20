---
id: "admin/integrations/oauth2-provider#limitations"
title: "OAuth2 Provider"
heading: "Limitations"
group: "Administration"
order: 209
url: "/docs/admin/integrations/oauth2-provider#limitations"
anchor: "limitations"
terms: ["limitations","lists","current","experimental","oauth2","provider","scope","system","tokens","full","access","client","credentials","grant","support","implicit","deprecated","oauth","only","opaque","response","type","token","unsupported","feature","implementation","responsetype","supported","flow","leakage","risks","requests","return","unsupportedresponsetype","limited"]
hash: "0a08c27260319aeb57b987468d600ea4bfe99ccc987d34f95232c1b4d5e98429"
mode: "agent-primary"
facts: [{"kind":"code","literal":"response_type=token","chunkId":"admin/integrations/oauth2-provider#limitations"},{"kind":"code","literal":"unsupported_response_type","chunkId":"admin/integrations/oauth2-provider#limitations"},{"kind":"value","literal":"2.1","chunkId":"admin/integrations/oauth2-provider#limitations"}]
sources: [{"chunkId":"admin/integrations/oauth2-provider#limitations","url":"/docs/admin/integrations/oauth2-provider#limitations","anchor":"limitations"}]
---

Lists current limitations of the experimental OAuth2 provider: no scope system (all tokens have full API access), no client credentials grant, no support for the implicit grant (deprecated by OAuth 2.1), and only opaque (non-JWT) access tokens.
