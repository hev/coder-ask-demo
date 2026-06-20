---
id: "admin/provisioners#types-of-provisioners"
title: "External Provisioners"
heading: "Types of provisioners"
group: "Administration"
order: 327
url: "/docs/admin/provisioners#types-of-provisioners"
anchor: "types-of-provisioners"
terms: ["types","provisioners","distinguishes","organization","scoped","user","pick","jobs","require","least","template","admin","role","create","built","authenticated","always","only","templates","explicitly","tagged","scope","coder","provisioner","start","name","another","terminal","push","requires","prem","owner","daemons","broadly","categorized","specified","starting","daemon","users","higher"]
hash: "194dca20a6a2ce632d44020f239f67e77df55ca46ea5c512b57db3c52c904bc7"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder provisioner start --org \u003corganization_name\u003e","chunkId":"admin/provisioners#types-of-provisioners"},{"kind":"code","literal":"coder provisioner start","chunkId":"admin/provisioners#types-of-provisioners"},{"kind":"code","literal":"coder provisioner start \\\n  --tag scope=user\n\n# In another terminal, create/push\n# a template that requires user provisioners\ncoder templates push on-prem \\\n  --provisioner-tag scope=user","chunkId":"admin/provisioners#types-of-provisioners"},{"kind":"code","literal":"organization","chunkId":"admin/provisioners#types-of-provisioners"},{"kind":"code","literal":"user","chunkId":"admin/provisioners#types-of-provisioners"},{"kind":"code","literal":"-tag=scope=\u003cscope\u003e","chunkId":"admin/provisioners#types-of-provisioners"},{"kind":"code","literal":"scope=organization owner=\"\"","chunkId":"admin/provisioners#types-of-provisioners"},{"kind":"code","literal":"--org","chunkId":"admin/provisioners#types-of-provisioners"},{"kind":"code","literal":"scope=user","chunkId":"admin/provisioners#types-of-provisioners"},{"kind":"flag","literal":"-t---tag","chunkId":"admin/provisioners#types-of-provisioners"},{"kind":"flag","literal":"--provisioner-daemons","chunkId":"admin/provisioners#types-of-provisioners"},{"kind":"flag","literal":"--psk","chunkId":"admin/provisioners#types-of-provisioners"}]
sources: [{"chunkId":"admin/provisioners#types-of-provisioners","url":"/docs/admin/provisioners#types-of-provisioners","anchor":"types-of-provisioners"}]
---

Distinguishes organization-scoped from user-scoped provisioners. Organization-scoped provisioners can pick up any user's jobs and require at least the Template Admin role to create (built-in and PSK-authenticated provisioners are always organization-scoped). User-scoped provisioners, which any user can run, only pick up jobs from templates explicitly tagged for user scope.
