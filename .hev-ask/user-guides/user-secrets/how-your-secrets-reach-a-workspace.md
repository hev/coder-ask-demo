---
id: "user-guides/user-secrets#how-your-secrets-reach-a-workspace"
title: "User secrets"
heading: "How your secrets reach a workspace"
group: "User Guides"
order: 2764
url: "/docs/user-guides/user-secrets#how-your-secrets-reach-a-workspace"
anchor: "how-your-secrets-reach-a-workspace"
terms: ["secrets","reach","workspace","explains","applied","starts","agent","reconnects","changes","require","restart","take","effect","running","shells","keep","their","original","environment","details","creating","renaming","clearing","variable","file","behaves","across","restarts","warns","coder","never","deletes","secret","files","written","name","path","config","home","applies"]
hash: "40bd0670214c12cbd905b2b073cc48ccbc9b423fcaafdffa75330127a6ebd22e"
mode: "agent-primary"
facts: [{"kind":"code","literal":"--env NEW_NAME","chunkId":"user-guides/user-secrets#how-your-secrets-reach-a-workspace"},{"kind":"code","literal":"NEW_NAME","chunkId":"user-guides/user-secrets#how-your-secrets-reach-a-workspace"},{"kind":"code","literal":"--env \"\"","chunkId":"user-guides/user-secrets#how-your-secrets-reach-a-workspace"},{"kind":"code","literal":"--file NEW_PATH","chunkId":"user-guides/user-secrets#how-your-secrets-reach-a-workspace"},{"kind":"code","literal":"NEW_PATH","chunkId":"user-guides/user-secrets#how-your-secrets-reach-a-workspace"},{"kind":"code","literal":"--file \"\"","chunkId":"user-guides/user-secrets#how-your-secrets-reach-a-workspace"},{"kind":"code","literal":"rm \u003cpath\u003e","chunkId":"user-guides/user-secrets#how-your-secrets-reach-a-workspace"},{"kind":"code","literal":"~/config","chunkId":"user-guides/user-secrets#how-your-secrets-reach-a-workspace"},{"kind":"code","literal":"/home/coder/config","chunkId":"user-guides/user-secrets#how-your-secrets-reach-a-workspace"}]
sources: [{"chunkId":"user-guides/user-secrets#how-your-secrets-reach-a-workspace","url":"/docs/user-guides/user-secrets#how-your-secrets-reach-a-workspace","anchor":"how-your-secrets-reach-a-workspace"}]
---

Explains that secrets are applied when a workspace starts or its agent reconnects, so changes require a restart to take effect, and that running shells keep their original environment. Details how creating, renaming, or clearing environment-variable and file secrets behaves across restarts, and warns that Coder never deletes secret files it has written.
