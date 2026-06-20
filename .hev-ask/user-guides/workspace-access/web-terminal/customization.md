---
id: "user-guides/workspace-access/web-terminal#customization"
title: "Web Terminal"
heading: "Customization"
group: "User Guides"
order: 2838
url: "/docs/user-guides/workspace-access/web-terminal#customization"
anchor: "customization"
terms: ["customization","describes","customizing","terminal","including","user","font","selection","appearance","settings","applies","immediately","administrator","configured","rendering","engine","canvas","webgl","deployment","wide","requires","server","restart","coder","configuration","webterminalrenderer","options","renderer","customize","through","click","avatar","right","corner","select","choose","available","fonts","geist","mono"]
hash: "e8b1d449c91ddc3b0d8426a522a3e542817ca59bf71cddf20ac3d30a9b98889c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# In your Coder deployment configuration\nwebTerminalRenderer: \"canvas\"  # Options: canvas, webgl, dom","chunkId":"user-guides/workspace-access/web-terminal#customization"},{"kind":"code","literal":"CODER_WEB_TERMINAL_RENDERER=canvas","chunkId":"user-guides/workspace-access/web-terminal#customization"},{"kind":"code","literal":"canvas","chunkId":"user-guides/workspace-access/web-terminal#customization"},{"kind":"code","literal":"webgl","chunkId":"user-guides/workspace-access/web-terminal#customization"},{"kind":"code","literal":"dom","chunkId":"user-guides/workspace-access/web-terminal#customization"}]
sources: [{"chunkId":"user-guides/workspace-access/web-terminal#customization","url":"/docs/user-guides/workspace-access/web-terminal#customization","anchor":"customization"}]
---

Describes customizing the Web Terminal, including end-user font selection from the appearance settings that applies immediately, and an administrator-configured rendering engine (canvas, webgl, or dom) set deployment-wide that requires a server restart.
