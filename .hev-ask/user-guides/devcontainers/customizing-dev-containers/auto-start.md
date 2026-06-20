---
id: "user-guides/devcontainers/customizing-dev-containers#auto-start"
title: "Customizing dev containers"
heading: "Auto-start"
group: "User Guides"
order: 2734
url: "/docs/user-guides/devcontainers/customizing-dev-containers#auto-start"
anchor: "auto-start"
terms: ["auto","start","explains","customization","controls","whether","container","builds","starts","automatically","during","workspace","initialization","versus","waiting","manual","only","takes","effect","corresponding","template","level","discovery","setting","enabled","administrator","name","image","microsoft","devcontainers","base","ubuntu","customizations","coder","autostart","true","false","agent","enable","control"]
hash: "0e2c74f79c4d9b2c9db20fb4d8bae1d79723ae53b72a904c66d993acf6aeb3b0"
mode: "agent-primary"
facts: [{"kind":"code","literal":"{\n  \"name\": \"My Dev Container\",\n  \"image\": \"mcr.microsoft.com/devcontainers/base:ubuntu\",\n  \"customizations\": {\n    \"coder\": {\n      \"autoStart\": true\n    }\n  }\n}","chunkId":"user-guides/devcontainers/customizing-dev-containers#auto-start"},{"kind":"code","literal":"autoStart","chunkId":"user-guides/devcontainers/customizing-dev-containers#auto-start"},{"kind":"code","literal":"true","chunkId":"user-guides/devcontainers/customizing-dev-containers#auto-start"},{"kind":"code","literal":"false","chunkId":"user-guides/devcontainers/customizing-dev-containers#auto-start"},{"kind":"code","literal":"CODER_AGENT_DEVCONTAINERS_DISCOVERY_AUTOSTART_ENABLE","chunkId":"user-guides/devcontainers/customizing-dev-containers#auto-start"}]
sources: [{"chunkId":"user-guides/devcontainers/customizing-dev-containers#auto-start","url":"/docs/user-guides/devcontainers/customizing-dev-containers#auto-start","anchor":"auto-start"}]
---

Explains the auto-start customization that controls whether a dev container builds and starts automatically during workspace initialization versus waiting for a manual start. It only takes effect when the corresponding template-level discovery setting is enabled by an administrator.
