---
id: "user-guides/devcontainers/customizing-dev-containers#display-apps"
title: "Customizing dev containers"
heading: "Display apps"
group: "User Guides"
order: 2737
url: "/docs/user-guides/devcontainers/customizing-dev-containers#display-apps"
anchor: "display-apps"
terms: ["display","apps","describes","option","choosing","built","coder","terminal","helper","port","forwarding","code","variants","appear","container","letting","reduce","clutter","steer","developers","toward","preferred","tools","name","image","microsoft","devcontainers","base","ubuntu","customizations","displayapps","true","vscode","insiders","false","githubusercontent","devcontainer","control","disableddisable","guide"]
hash: "da5604c8180ab3f842e7d5f500e404a1230aada57e70eb5d89dd36d6c49f1fd2"
mode: "agent-primary"
facts: [{"kind":"code","literal":"{\n  \"name\": \"My Dev Container\",\n  \"image\": \"mcr.microsoft.com/devcontainers/base:ubuntu\",\n  \"customizations\": {\n    \"coder\": {\n      \"displayApps\": {\n        \"web_terminal\": true,\n        \"ssh_helper\": true,\n        \"port_forwarding_helper\": true,\n        \"vscode\": true,\n        \"vscode_insiders\": false\n      }\n    }\n  }\n}","chunkId":"user-guides/devcontainers/customizing-dev-containers#display-apps"},{"kind":"code","literal":"displayApps","chunkId":"user-guides/devcontainers/customizing-dev-containers#display-apps"},{"kind":"code","literal":"web_terminal","chunkId":"user-guides/devcontainers/customizing-dev-containers#display-apps"},{"kind":"code","literal":"true","chunkId":"user-guides/devcontainers/customizing-dev-containers#display-apps"},{"kind":"code","literal":"ssh_helper","chunkId":"user-guides/devcontainers/customizing-dev-containers#display-apps"},{"kind":"code","literal":"port_forwarding_helper","chunkId":"user-guides/devcontainers/customizing-dev-containers#display-apps"},{"kind":"code","literal":"vscode","chunkId":"user-guides/devcontainers/customizing-dev-containers#display-apps"},{"kind":"code","literal":"vscode_insiders","chunkId":"user-guides/devcontainers/customizing-dev-containers#display-apps"},{"kind":"code","literal":"false","chunkId":"user-guides/devcontainers/customizing-dev-containers#display-apps"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"user-guides/devcontainers/customizing-dev-containers#display-apps"},{"kind":"value","literal":"v2.34.3","chunkId":"user-guides/devcontainers/customizing-dev-containers#display-apps"},{"kind":"value","literal":"devcontainer-apps-bar.png","chunkId":"user-guides/devcontainers/customizing-dev-containers#display-apps"}]
sources: [{"chunkId":"user-guides/devcontainers/customizing-dev-containers#display-apps","url":"/docs/user-guides/devcontainers/customizing-dev-containers#display-apps","anchor":"display-apps"}]
---

Describes the display-apps option for choosing which built-in Coder apps (web terminal, SSH helper, port forwarding helper, and VS Code variants) appear for a dev container, letting you reduce clutter or steer developers toward preferred tools.
