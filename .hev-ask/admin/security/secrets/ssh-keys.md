---
id: "admin/security/secrets#ssh-keys"
title: "Secrets"
heading: "SSH Keys"
group: "Administration"
order: 364
url: "/docs/admin/security/secrets#ssh-keys"
anchor: "ssh-keys"
terms: ["keys","explains","coder","generates","pair","user","usable","authenticating","providers","other","tools","inside","workspaces","notes","fetched","memory","only","invoked","never","written","disk","command","githubusercontent","pairs","authentication","mechanism","within","attempt","gitsshcommand","environment","variable","users","view","their","public","account","settings","note","stored","held"]
hash: "a73a7e4a2da0a51b5318bbc8b61f68002c57c6dfdf2c0dc6816b2a4feb20ef6c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"$GIT_SSH_COMMAND","chunkId":"admin/security/secrets#ssh-keys"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/security/secrets#ssh-keys"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/security/secrets#ssh-keys"},{"kind":"value","literal":"ssh-keys.png","chunkId":"admin/security/secrets#ssh-keys"}]
sources: [{"chunkId":"admin/security/secrets#ssh-keys","url":"/docs/admin/security/secrets#ssh-keys","anchor":"ssh-keys"}]
---

Explains that Coder generates an SSH key pair per user, usable for authenticating with git providers and other tools inside workspaces. Notes the keys are fetched in-memory only when SSH is invoked and are never written to disk in workspaces.
