---
id: "user-guides/user-secrets#limits"
title: "User secrets"
heading: "Limits"
group: "User Guides"
order: 2765
url: "/docs/user-guides/user-secrets#limits"
anchor: "limits"
terms: ["limits","lists","caps","coder","enforces","user","secrets","including","maximum","number","total","stored","bytes","environment","injection","byte","budget","secret","size","variable","name","length","count","against","tighter","because","operating","system","process","very","large","values","should","injected","files","instead","path","home","file","subject"]
hash: "dfac2d7810ce214475f2fc0f9c4250f74b3cdd19a4513cc593fa6f6d6714ed31"
mode: "agent-primary"
facts: [{"kind":"code","literal":"--env","chunkId":"user-guides/user-secrets#limits"},{"kind":"code","literal":"CODER_*","chunkId":"user-guides/user-secrets#limits"},{"kind":"code","literal":"PATH","chunkId":"user-guides/user-secrets#limits"},{"kind":"code","literal":"HOME","chunkId":"user-guides/user-secrets#limits"},{"kind":"code","literal":"--file","chunkId":"user-guides/user-secrets#limits"}]
sources: [{"chunkId":"user-guides/user-secrets#limits","url":"/docs/user-guides/user-secrets#limits","anchor":"limits"}]
---

Lists the caps Coder enforces on user secrets, including a maximum number per user, total stored bytes, an environment-injection byte budget, per-secret size, and variable name length. Environment secrets count against a tighter budget because of operating-system process-environment limits, so very large values should be injected as files instead.
