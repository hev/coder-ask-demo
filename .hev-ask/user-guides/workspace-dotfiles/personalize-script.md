---
id: "user-guides/workspace-dotfiles#personalize-script"
title: "Dotfiles"
heading: "Personalize script"
group: "User Guides"
order: 2851
url: "/docs/user-guides/workspace-dotfiles#personalize-script"
anchor: "personalize-script"
terms: ["personalize","script","describes","optional","templates","support","runs","startup","users","populate","customization","commands","invoke","dotfiles","command","inline","simple","such","installing","favorite","tools","bash","sudo","update","install","some","every","time","workspace","boots","neovim","fish","cargo","coder","repo","registry","configured","executing","customize","their"]
hash: "fb3a554f6262f7cda23d3fac4554b47931cd408250b03215fbd044ff57dab16c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"#!/bin/bash\nsudo apt update\n# Install some of my favorite tools every time my workspace boots\nsudo apt install -y neovim fish cargo","chunkId":"user-guides/workspace-dotfiles#personalize-script"},{"kind":"code","literal":"~/personalize","chunkId":"user-guides/workspace-dotfiles#personalize-script"},{"kind":"code","literal":"personalize","chunkId":"user-guides/workspace-dotfiles#personalize-script"},{"kind":"code","literal":"coder dotfiles \u003crepo\u003e","chunkId":"user-guides/workspace-dotfiles#personalize-script"},{"kind":"value","literal":"registry.coder.com","chunkId":"user-guides/workspace-dotfiles#personalize-script"}]
sources: [{"chunkId":"user-guides/workspace-dotfiles#personalize-script","url":"/docs/user-guides/workspace-dotfiles#personalize-script","anchor":"personalize-script"}]
---

Describes the optional personalize script that templates can support, which runs on startup and which users populate with customization commands. It can invoke the dotfiles command or inline simple commands such as installing favorite tools.
