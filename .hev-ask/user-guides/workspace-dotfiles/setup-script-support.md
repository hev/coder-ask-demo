---
id: "user-guides/workspace-dotfiles#setup-script-support"
title: "Dotfiles"
heading: "Setup script support"
group: "User Guides"
order: 2852
url: "/docs/user-guides/workspace-dotfiles#setup-script-support"
anchor: "setup-script-support"
terms: ["setup","script","support","explains","coder","looks","several","recognized","filenames","dotfiles","repo","runs","first","match","finds","ignoring","rest","must","executable","instructions","given","making","fails","path","chmod","name","commit","make","push","install","bootstrap","user","their","creating","following","files","above","found","specified","order"]
hash: "428c2abd980e078b6e1865b342f0a9d2a47cf2c2be09b921c1b3ff60e5399b5c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"cd \u003cpath_to_dotfiles_repo\u003e\nchmod +x \u003cscript_name\u003e\ngit commit -m \"Make \u003cscript_name\u003e executable\" \u003cscript_name\u003e\ngit push","chunkId":"user-guides/workspace-dotfiles#setup-script-support"},{"kind":"code","literal":"install.sh","chunkId":"user-guides/workspace-dotfiles#setup-script-support"},{"kind":"code","literal":"install","chunkId":"user-guides/workspace-dotfiles#setup-script-support"},{"kind":"code","literal":"bootstrap.sh","chunkId":"user-guides/workspace-dotfiles#setup-script-support"},{"kind":"code","literal":"bootstrap","chunkId":"user-guides/workspace-dotfiles#setup-script-support"},{"kind":"code","literal":"script/bootstrap","chunkId":"user-guides/workspace-dotfiles#setup-script-support"},{"kind":"code","literal":"setup.sh","chunkId":"user-guides/workspace-dotfiles#setup-script-support"},{"kind":"code","literal":"setup","chunkId":"user-guides/workspace-dotfiles#setup-script-support"},{"kind":"code","literal":"script/setup","chunkId":"user-guides/workspace-dotfiles#setup-script-support"}]
sources: [{"chunkId":"user-guides/workspace-dotfiles#setup-script-support","url":"/docs/user-guides/workspace-dotfiles#setup-script-support","anchor":"setup-script-support"}]
---

Explains that Coder looks for one of several recognized setup script filenames in a dotfiles repo and runs the first match it finds, ignoring the rest. The script must be executable, and instructions are given for making it executable if dotfiles setup fails.
