---
id: "user-guides/workspace-access/emacs-tramp#directory-tracking"
title: "Emacs TRAMP"
heading: "Directory Tracking"
group: "User Guides"
order: 2794
url: "/docs/user-guides/workspace-access/emacs-tramp#directory-tracking"
anchor: "directory-tracking"
terms: ["directory","tracking","describes","fixing","emacs","working","remote","workspace","ansi","term","terminal","requires","setting","name","environment","variable","template","adding","shell","escape","code","hooks","follows","current","eshell","tracks","directories","automatically","data","coder","resource","agent","main","value","default","bashrc","zshrc","might","problem","while"]
hash: "5ef7744bd7e88e914fc2aeb743a267e729e1027d122141d80dd1c24dd32f9dcc"
mode: "agent-primary"
facts: [{"kind":"code","literal":"data \"coder_workspace\" \"me\" {\n   }\n\n   resource \"coder_agent\" \"main\" {\n     # ...\n     env = {\n       name = \"CODER_WORKSPACE_NAME\"\n       value = data.coder_workspace.me.name\n     }\n   }","chunkId":"user-guides/workspace-access/emacs-tramp#directory-tracking"},{"kind":"code","literal":"ansi-term","chunkId":"user-guides/workspace-access/emacs-tramp#directory-tracking"},{"kind":"code","literal":"default-directory","chunkId":"user-guides/workspace-access/emacs-tramp#directory-tracking"},{"kind":"code","literal":"~/.bashrc","chunkId":"user-guides/workspace-access/emacs-tramp#directory-tracking"},{"kind":"code","literal":"~/.zshrc","chunkId":"user-guides/workspace-access/emacs-tramp#directory-tracking"},{"kind":"code","literal":"eshell","chunkId":"user-guides/workspace-access/emacs-tramp#directory-tracking"}]
sources: [{"chunkId":"user-guides/workspace-access/emacs-tramp#directory-tracking","url":"/docs/user-guides/workspace-access/emacs-tramp#directory-tracking","anchor":"directory-tracking"}]
---

Describes fixing directory tracking in Emacs when working over a remote workspace. For the ansi-term terminal it requires setting a workspace-name environment variable in the template and adding shell escape-code hooks so Emacs follows the current directory; eshell tracks directories automatically.
