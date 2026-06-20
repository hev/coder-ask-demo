---
id: "user-guides/desktop/desktop-connect-sync#troubleshooting"
title: "Coder Desktop Connect and Sync"
heading: "Troubleshooting"
group: "User Guides"
order: 2725
url: "/docs/user-guides/desktop/desktop-connect-sync#troubleshooting"
anchor: "troubleshooting"
terms: ["troubleshooting","explains","some","apps","requiring","secure","browser","context","fail","coder","connect","since","uses","custom","hostnames","without","facing","even","though","tunnel","encrypted","provides","steps","mark","workspace","trusted","origins","chrome","firefox","localhost","https","port","forward","flags","unsafely","treat","insecure","origin","http","8080"]
hash: "046a027a209862217d00c99c26511c1b6415281e00774d35ec3b23fb3886af0f"
mode: "agent-primary"
facts: [{"kind":"code","literal":"localhost","chunkId":"user-guides/desktop/desktop-connect-sync#troubleshooting"},{"kind":"code","literal":"HTTPS","chunkId":"user-guides/desktop/desktop-connect-sync#troubleshooting"},{"kind":"code","literal":"coder port-forward","chunkId":"user-guides/desktop/desktop-connect-sync#troubleshooting"},{"kind":"code","literal":"chrome://flags/#unsafely-treat-insecure-origin-as-secure","chunkId":"user-guides/desktop/desktop-connect-sync#troubleshooting"},{"kind":"code","literal":"http","chunkId":"user-guides/desktop/desktop-connect-sync#troubleshooting"},{"kind":"code","literal":"http://your-workspace.coder:8080","chunkId":"user-guides/desktop/desktop-connect-sync#troubleshooting"},{"kind":"code","literal":"about:config","chunkId":"user-guides/desktop/desktop-connect-sync#troubleshooting"},{"kind":"code","literal":"dom.securecontext.allowlist","chunkId":"user-guides/desktop/desktop-connect-sync#troubleshooting"},{"kind":"code","literal":"your-workspace.coder","chunkId":"user-guides/desktop/desktop-connect-sync#troubleshooting"},{"kind":"value","literal":"developer.mozilla.org","chunkId":"user-guides/desktop/desktop-connect-sync#troubleshooting"},{"kind":"value","literal":"e.g","chunkId":"user-guides/desktop/desktop-connect-sync#troubleshooting"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"user-guides/desktop/desktop-connect-sync#troubleshooting"},{"kind":"value","literal":"v2.34.3","chunkId":"user-guides/desktop/desktop-connect-sync#troubleshooting"},{"kind":"value","literal":"chrome-insecure-origin.png","chunkId":"user-guides/desktop/desktop-connect-sync#troubleshooting"},{"kind":"value","literal":"firefox-insecure-origin.png","chunkId":"user-guides/desktop/desktop-connect-sync#troubleshooting"}]
sources: [{"chunkId":"user-guides/desktop/desktop-connect-sync#troubleshooting","url":"/docs/user-guides/desktop/desktop-connect-sync#troubleshooting","anchor":"troubleshooting"}]
---

Explains why some web apps requiring a secure browser context fail over Coder Connect, since it uses custom hostnames without browser-facing TLS even though the tunnel is encrypted. Provides steps to mark workspace hostnames as trusted secure origins in Chrome and Firefox.
