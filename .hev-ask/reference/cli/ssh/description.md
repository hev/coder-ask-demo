---
id: "reference/cli/ssh#description"
title: "ssh"
heading: "Description"
group: "Reference"
order: 2356
url: "/docs/reference/cli/ssh#description"
anchor: "description"
terms: ["description","notes","command","lacks","full","parity","standard","suggesting","config","functionality","shows","pass","flags","directly","remote","does","users","need","create","configuration","coder","separate","executed","workspace"]
hash: "b13bebc4ba2834f8c2953c4253c9608dfc9862f9ea830bc4e7a5175f74e2a346"
mode: "source-primary"
facts: [{"kind":"code","literal":"This command does not have full parity with the standard SSH command. For users who need the full functionality of SSH, create an ssh configuration with `coder config-ssh`.\n\n  - Use `--` to separate and pass flags directly to the command executed via SSH.:\n\n     $ coder ssh \u003cworkspace\u003e -- ls -la","chunkId":"reference/cli/ssh#description"}]
sources: [{"chunkId":"reference/cli/ssh#description","url":"/docs/reference/cli/ssh#description","anchor":"description"}]
---

Notes that this command lacks full parity with standard SSH (suggesting config-ssh for full functionality) and shows how to pass flags directly to the remote command.
