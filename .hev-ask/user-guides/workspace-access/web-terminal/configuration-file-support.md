---
id: "user-guides/workspace-access/web-terminal#configuration-file-support"
title: "Web Terminal"
heading: "Configuration File Support"
group: "User Guides"
order: 2837
url: "/docs/user-guides/workspace-access/web-terminal#configuration-file-support"
anchor: "configuration-file-support"
terms: ["configuration","file","support","explains","terminal","configured","programmatically","rather","through","config","supports","user","customization","such","font","choice","shell","environment","dotfiles","files","automatically","type","variable","bashrc","zshrc","export","custom","prompt","alias","aliases","colors","cterm","xterm","256color","uses","under","hood","however","customize","various"]
hash: "b7b774496fbeee03678e830b4eff5a288d8f8294724388ece2df636f667a7e37"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# ~/.bashrc or ~/.zshrc\nexport PS1=\"\\u@\\h:\\w\\$ \"  # Custom prompt\nalias ll=\"ls -lah\"         # Custom aliases\n\n# Set terminal colors\nexport CTERM=xterm-256color","chunkId":"user-guides/workspace-access/web-terminal#configuration-file-support"},{"kind":"code","literal":"xterm-256color","chunkId":"user-guides/workspace-access/web-terminal#configuration-file-support"},{"kind":"value","literal":"xterm.js","chunkId":"user-guides/workspace-access/web-terminal#configuration-file-support"}]
sources: [{"chunkId":"user-guides/workspace-access/web-terminal#configuration-file-support","url":"/docs/user-guides/workspace-access/web-terminal#configuration-file-support","anchor":"configuration-file-support"}]
---

Explains that the Web Terminal is configured programmatically rather than through a config file, but supports user customization such as font choice, the shell environment via dotfiles and rc files, and an automatically set terminal type variable.
