---
id: "user-guides/workspace-access/emacs-tramp#connecting-to-a-workspace"
title: "Emacs TRAMP"
heading: "Connecting To A Workspace"
group: "User Guides"
order: 2793
url: "/docs/user-guides/workspace-access/emacs-tramp#connecting-to-a-workspace"
anchor: "connecting-to-a-workspace"
terms: ["connecting","workspace","explains","emacs","tramp","after","configuring","opening","remote","home","directory","dired","entering","path","also","describes","switching","default","transport","suits","jumpbox","complex","network","setups","affects","tracking","coder","config","setq","method","name","init","ansi","term","connect","first","format","type","input","enter"]
hash: "8ba3df2ba68c731a6f6244ca7ab43840dd939b0cf06fdf064abc6f5a9c241521"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder config-ssh","chunkId":"user-guides/workspace-access/emacs-tramp#connecting-to-a-workspace"},{"kind":"code","literal":"(setq tramp-default-method \"ssh\")","chunkId":"user-guides/workspace-access/emacs-tramp#connecting-to-a-workspace"},{"kind":"code","literal":"coder.\u003cWORKSPACE NAME\u003e","chunkId":"user-guides/workspace-access/emacs-tramp#connecting-to-a-workspace"},{"kind":"code","literal":"C-x d","chunkId":"user-guides/workspace-access/emacs-tramp#connecting-to-a-workspace"},{"kind":"code","literal":"/-:coder.\u003cWORKSPACE NAME\u003e:","chunkId":"user-guides/workspace-access/emacs-tramp#connecting-to-a-workspace"},{"kind":"code","literal":"init.el","chunkId":"user-guides/workspace-access/emacs-tramp#connecting-to-a-workspace"},{"kind":"code","literal":"/-:coder.\u003cWORKSPACE NAME\u003e","chunkId":"user-guides/workspace-access/emacs-tramp#connecting-to-a-workspace"},{"kind":"code","literal":"tramp-default-method","chunkId":"user-guides/workspace-access/emacs-tramp#connecting-to-a-workspace"},{"kind":"code","literal":"ansi-term","chunkId":"user-guides/workspace-access/emacs-tramp#connecting-to-a-workspace"}]
sources: [{"chunkId":"user-guides/workspace-access/emacs-tramp#connecting-to-a-workspace","url":"/docs/user-guides/workspace-access/emacs-tramp#connecting-to-a-workspace","anchor":"connecting-to-a-workspace"}]
---

Explains connecting Emacs TRAMP to a workspace after configuring SSH, opening the remote home directory in Dired by entering the workspace path. Also describes switching TRAMP from its default SCP transport to SSH, which suits jumpbox or complex network setups and affects directory tracking.
