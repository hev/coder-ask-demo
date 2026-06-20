---
id: "reference/cli/config-ssh#description"
title: "config-ssh"
heading: "Description"
group: "Reference"
order: 2046
url: "/docs/reference/cli/config-ssh#description"
anchor: "description"
terms: ["description","gives","examples","passing","options","apply","workspaces","previewing","changes","before","writing","option","coder","config","forwardagent","would","made"]
hash: "0ea35b9aee06daeac0d048db94d632e3e48cd9992f9b6b93ffdda1e7582f4c64"
mode: "source-primary"
facts: [{"kind":"code","literal":"- You can use -o (or --ssh-option) so set SSH options to be used for all your\nworkspaces:\n\n     $ coder config-ssh -o ForwardAgent=yes\n\n  - You can use --dry-run (or -n) to see the changes that would be made:\n\n     $ coder config-ssh --dry-run","chunkId":"reference/cli/config-ssh#description"}]
sources: [{"chunkId":"reference/cli/config-ssh#description","url":"/docs/reference/cli/config-ssh#description","anchor":"description"}]
---

Gives examples of passing SSH options to apply to all workspaces and of previewing the changes with a dry run before writing them.
