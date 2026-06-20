---
id: "user-guides/workspace-access/remote-desktops#vnc"
title: "Remote Desktop"
heading: "VNC"
group: "User Guides"
order: 2820
url: "/docs/user-guides/workspace-access/remote-desktops#vnc"
anchor: "vnc"
terms: ["describes","connecting","linux","workspace","desktop","client","requires","installing","server","connections","through","coder","forwarded","port","browser","based","kasmvnc","module","reference","image","provided","starting","point","forward","name","5900","localhost","github","tigervnc","registry","githubusercontent","common","connect","session","installed","local","machine","accessed","there","additional"]
hash: "d90d5c1314d3c7036aaa395e797e03adc96ee7648702c7a00cd8ab9c88453ef5"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder port-forward \u003cworkspace-name\u003e --tcp 5900:5900","chunkId":"user-guides/workspace-access/remote-desktops#vnc"},{"kind":"code","literal":"\u003cworkspace-name\u003e.coder:5900","chunkId":"user-guides/workspace-access/remote-desktops#vnc"},{"kind":"code","literal":"localhost:5900","chunkId":"user-guides/workspace-access/remote-desktops#vnc"},{"kind":"value","literal":"github.com","chunkId":"user-guides/workspace-access/remote-desktops#vnc"},{"kind":"value","literal":"24.04","chunkId":"user-guides/workspace-access/remote-desktops#vnc"},{"kind":"value","literal":"e.g","chunkId":"user-guides/workspace-access/remote-desktops#vnc"},{"kind":"value","literal":"tigervnc.org","chunkId":"user-guides/workspace-access/remote-desktops#vnc"},{"kind":"value","literal":"registry.coder.com","chunkId":"user-guides/workspace-access/remote-desktops#vnc"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"user-guides/workspace-access/remote-desktops#vnc"},{"kind":"value","literal":"v2.34.3","chunkId":"user-guides/workspace-access/remote-desktops#vnc"},{"kind":"value","literal":"vnc-desktop.png","chunkId":"user-guides/workspace-access/remote-desktops#vnc"}]
sources: [{"chunkId":"user-guides/workspace-access/remote-desktops#vnc","url":"/docs/user-guides/workspace-access/remote-desktops#vnc","anchor":"vnc"}]
---

Describes connecting to a Linux workspace desktop with a VNC client, which requires installing a VNC server in the workspace. Connections can go through Coder Desktop, a forwarded port via the CLI, or a browser-based KasmVNC module, with a reference image provided as a starting point.
