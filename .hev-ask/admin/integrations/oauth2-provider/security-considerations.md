---
id: "admin/integrations/oauth2-provider#security-considerations"
title: "OAuth2 Provider"
heading: "Security Considerations"
group: "Administration"
order: 212
url: "/docs/admin/integrations/oauth2-provider#security-considerations"
anchor: "security-considerations"
terms: ["security","considerations","recommends","oauth2","practices","always","https","production","enforce","mandatory","pkce","register","only","trusted","redirect","uris","dangerous","schemes","blocked","custom","native","allowed","periodically","rotate","client","secrets","javascript","data","file","myapp","protect","tokens","transit","implement","authorization","code","clients","public","confidential","validate"]
hash: "d807f17eb5e8f5fb369c2b254a24d3d89957a1f1aa6a7418eda067e43db03954"
mode: "agent-primary"
facts: [{"kind":"code","literal":"javascript:","chunkId":"admin/integrations/oauth2-provider#security-considerations"},{"kind":"code","literal":"data:","chunkId":"admin/integrations/oauth2-provider#security-considerations"},{"kind":"code","literal":"file:","chunkId":"admin/integrations/oauth2-provider#security-considerations"},{"kind":"code","literal":"ftp:","chunkId":"admin/integrations/oauth2-provider#security-considerations"},{"kind":"code","literal":"myapp://","chunkId":"admin/integrations/oauth2-provider#security-considerations"}]
sources: [{"chunkId":"admin/integrations/oauth2-provider#security-considerations","url":"/docs/admin/integrations/oauth2-provider#security-considerations","anchor":"security-considerations"}]
---

Recommends OAuth2 security practices: always use HTTPS in production, enforce the mandatory PKCE, register only trusted redirect URIs (dangerous schemes are blocked but custom native-app schemes are allowed), and periodically rotate client secrets.
