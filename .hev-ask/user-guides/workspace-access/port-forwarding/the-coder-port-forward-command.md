---
id: "user-guides/workspace-access/port-forwarding#the-coder-port-forward-command"
title: "Port Forwarding"
heading: "The coder port-forward command"
group: "User Guides"
order: 2816
url: "/docs/user-guides/workspace-access/port-forwarding#the-coder-port-forward-command"
anchor: "the-coder-port-forward-command"
terms: ["coder","port","forward","command","describes","forwarding","ports","workspace","local","machine","including","supported","syntax","single","optional","remote","comma","separated","lists","ranges","examples","myworkspace","8000","8080","3000","9990","9999","port1","port2","start","help","accessed","locally","both","line","flags","given","once","multiple","times"]
hash: "bfd9b05dc2d5352bfa011f70fba8e33a03a8f33b577c78137fe927d6ce05ca07"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder port-forward myworkspace --tcp 8000:8080","chunkId":"user-guides/workspace-access/port-forwarding#the-coder-port-forward-command"},{"kind":"code","literal":"coder port-forward myworkspace --tcp 3000,9990-9999","chunkId":"user-guides/workspace-access/port-forwarding#the-coder-port-forward-command"},{"kind":"code","literal":"coder port-forward","chunkId":"user-guides/workspace-access/port-forwarding#the-coder-port-forward-command"},{"kind":"code","literal":"--tcp","chunkId":"user-guides/workspace-access/port-forwarding#the-coder-port-forward-command"},{"kind":"code","literal":"--udp","chunkId":"user-guides/workspace-access/port-forwarding#the-coder-port-forward-command"},{"kind":"code","literal":"local_port[:remote_port]","chunkId":"user-guides/workspace-access/port-forwarding#the-coder-port-forward-command"},{"kind":"code","literal":"local_port1,local_port2","chunkId":"user-guides/workspace-access/port-forwarding#the-coder-port-forward-command"},{"kind":"code","literal":"start_port-end_port","chunkId":"user-guides/workspace-access/port-forwarding#the-coder-port-forward-command"},{"kind":"code","literal":"8080","chunkId":"user-guides/workspace-access/port-forwarding#the-coder-port-forward-command"},{"kind":"code","literal":"8000","chunkId":"user-guides/workspace-access/port-forwarding#the-coder-port-forward-command"},{"kind":"code","literal":"3000","chunkId":"user-guides/workspace-access/port-forwarding#the-coder-port-forward-command"},{"kind":"code","literal":"9990","chunkId":"user-guides/workspace-access/port-forwarding#the-coder-port-forward-command"},{"kind":"code","literal":"9999","chunkId":"user-guides/workspace-access/port-forwarding#the-coder-port-forward-command"},{"kind":"code","literal":"coder port-forward --help","chunkId":"user-guides/workspace-access/port-forwarding#the-coder-port-forward-command"}]
sources: [{"chunkId":"user-guides/workspace-access/port-forwarding#the-coder-port-forward-command","url":"/docs/user-guides/workspace-access/port-forwarding#the-coder-port-forward-command","anchor":"the-coder-port-forward-command"}]
---

Describes the port-forward command for forwarding TCP or UDP ports from a workspace to the local machine, including the supported syntax for single ports, optional remote ports, comma-separated lists, and ranges, with examples.
