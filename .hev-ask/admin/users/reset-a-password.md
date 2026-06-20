---
id: "admin/users#reset-a-password"
title: "Users"
heading: "Reset a password"
group: "Administration"
order: 584
url: "/docs/admin/users#reset-a-password"
anchor: "reset-a-password"
terms: ["reset","password","covers","resets","self","service","login","screen","forgot","flow","requires","email","notifications","available","since","admin","driven","only","works","host","running","control","plane","including","exec","kubernetes","coder","username","help","usage","instructions","kubectl","deployment","bash","owner","users","their","independently","clicking","feature"]
hash: "ac260bdec46dbcd412fe96fdef4e819b744f34bd72ce32f8f84bf4b957740dbd"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# run `coder reset-password \u003cusername\u003e --help` for usage instructions\ncoder reset-password \u003cusername\u003e","chunkId":"admin/users#reset-a-password"},{"kind":"code","literal":"kubectl exec -it deployment/coder -n coder -- /bin/bash\n\ncoder reset-password \u003cusername\u003e","chunkId":"admin/users#reset-a-password"},{"kind":"code","literal":"owner","chunkId":"admin/users#reset-a-password"},{"kind":"value","literal":"2.17.0","chunkId":"admin/users#reset-a-password"},{"kind":"value","literal":"e.g","chunkId":"admin/users#reset-a-password"}]
sources: [{"chunkId":"admin/users#reset-a-password","url":"/docs/admin/users#reset-a-password","anchor":"reset-a-password"}]
---

Covers password resets: self-service via the login screen Forgot Password flow (requires email notifications, available since 2.17.0) and admin-driven resets via UI or CLI. The CLI reset only works on the host running the control plane, including exec into the pod on Kubernetes.
