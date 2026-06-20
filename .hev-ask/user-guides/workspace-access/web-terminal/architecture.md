---
id: "user-guides/workspace-access/web-terminal#architecture"
title: "Web Terminal"
heading: "Architecture"
group: "User Guides"
order: 2836
url: "/docs/user-guides/workspace-access/web-terminal#architecture"
anchor: "architecture"
terms: ["architecture","explains","terminal","works","browser","rendering","xterm","websocket","carrying","traffic","through","coder","server","workspace","agent","shell","process","reconnection","tokens","keep","session","state","continues","running","across","page","refreshes","network","drops","closed","browsers","creates","persistent","connection","between","renders","maintains","latency","routes","manages"]
hash: "f4993abb94c59bafdb5962a04e93010d07913552bd11e079f9662939b6b904d5"
mode: "agent-primary"
facts: [{"kind":"value","literal":"xterm.js","chunkId":"user-guides/workspace-access/web-terminal#architecture"}]
sources: [{"chunkId":"user-guides/workspace-access/web-terminal#architecture","url":"/docs/user-guides/workspace-access/web-terminal#architecture","anchor":"architecture"}]
---

Explains how the Web Terminal works, with the browser rendering via xterm.js and a WebSocket carrying traffic through the Coder server and workspace agent to the shell process. Reconnection tokens keep session state so the shell continues running across page refreshes, network drops, and closed browsers.
