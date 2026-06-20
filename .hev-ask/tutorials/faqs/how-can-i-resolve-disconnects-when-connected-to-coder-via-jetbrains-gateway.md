---
id: "tutorials/faqs#how-can-i-resolve-disconnects-when-connected-to-coder-via-jetbrains-gateway"
title: "FAQs"
heading: "How can I resolve disconnects when connected to Coder via JetBrains Gateway?"
group: "Tutorials"
order: 2620
url: "/docs/tutorials/faqs#how-can-i-resolve-disconnects-when-connected-to-coder-via-jetbrains-gateway"
anchor: "how-can-i-resolve-disconnects-when-connected-to-coder-via-jetbrains-gateway"
terms: ["resolve","disconnects","connected","coder","jetbrains","gateway","resolves","sessions","fail","reconnect","after","network","change","such","toggling","adding","keep","alive","interval","local","config","detects","dead","connection","forces","recreate","session","must","separate","block","since","overwrites","host","entries","internet","changes","document","might","lost","trying"]
hash: "e54cb92a35ae1b16db7d747e97aa4162dbb8066776eb9d873880e18f35ec9097"
mode: "agent-primary"
facts: [{"kind":"code","literal":"No internet connection. Changes in the document might be lost. Trying to reconnect…","chunkId":"tutorials/faqs#how-can-i-resolve-disconnects-when-connected-to-coder-via-jetbrains-gateway"},{"kind":"code","literal":"Host coder-jetbrains--*\n  ServerAliveInterval 5","chunkId":"tutorials/faqs#how-can-i-resolve-disconnects-when-connected-to-coder-via-jetbrains-gateway"},{"kind":"code","literal":"ServerAliveCountMax","chunkId":"tutorials/faqs#how-can-i-resolve-disconnects-when-connected-to-coder-via-jetbrains-gateway"},{"kind":"code","literal":"ServerAliveInterval","chunkId":"tutorials/faqs#how-can-i-resolve-disconnects-when-connected-to-coder-via-jetbrains-gateway"}]
sources: [{"chunkId":"tutorials/faqs#how-can-i-resolve-disconnects-when-connected-to-coder-via-jetbrains-gateway","url":"/docs/tutorials/faqs#how-can-i-resolve-disconnects-when-connected-to-coder-via-jetbrains-gateway","anchor":"how-can-i-resolve-disconnects-when-connected-to-coder-via-jetbrains-gateway"}]
---

Resolves JetBrains Gateway sessions that fail to reconnect after a network change (such as toggling a VPN) by adding a keep-alive interval to the local SSH config so SSH detects the dead connection and forces Gateway to recreate the session; this must be a separate config block since Gateway overwrites its own host entries.
