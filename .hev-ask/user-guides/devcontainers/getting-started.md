---
id: "user-guides/devcontainers#getting-started"
title: "Dev Containers"
heading: "Getting started"
group: "User Guides"
order: 2728
url: "/docs/user-guides/devcontainers#getting-started"
anchor: "getting-started"
terms: ["getting","started","walks","through","adding","container","configuration","file","repository","live","minimal","example","coder","discovers","starts","containers","either","manually","automatically","once","running","appears","agent","reachable","terminal","code","name","image","microsoft","devcontainers","base","ubuntu","devcontainer","json","folder","workspace","githubusercontent","discovery","defines","development"]
hash: "ba8544bff9d33dab1297e524610ab4308c9c293d2b9e8d7299aeaec280b91313"
mode: "agent-primary"
facts: [{"kind":"code","literal":"{\n  \"name\": \"My Dev Container\",\n  \"image\": \"mcr.microsoft.com/devcontainers/base:ubuntu\"\n}","chunkId":"user-guides/devcontainers#getting-started"},{"kind":"code","literal":"devcontainer.json","chunkId":"user-guides/devcontainers#getting-started"},{"kind":"code","literal":".devcontainer/devcontainer.json","chunkId":"user-guides/devcontainers#getting-started"},{"kind":"code","literal":".devcontainer.json","chunkId":"user-guides/devcontainers#getting-started"},{"kind":"code","literal":".devcontainer/\u003cfolder\u003e/devcontainer.json","chunkId":"user-guides/devcontainers#getting-started"},{"kind":"code","literal":"coder_devcontainer","chunkId":"user-guides/devcontainers#getting-started"},{"kind":"code","literal":"coder ssh \u003cworkspace\u003e.\u003cagent\u003e","chunkId":"user-guides/devcontainers#getting-started"},{"kind":"value","literal":"containers.dev","chunkId":"user-guides/devcontainers#getting-started"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"user-guides/devcontainers#getting-started"},{"kind":"value","literal":"v2.34.3","chunkId":"user-guides/devcontainers#getting-started"},{"kind":"value","literal":"devcontainer-discovery.png","chunkId":"user-guides/devcontainers#getting-started"}]
sources: [{"chunkId":"user-guides/devcontainers#getting-started","url":"/docs/user-guides/devcontainers#getting-started","anchor":"getting-started"}]
---

Walks through adding a dev container configuration file to a repository, where it can live, and a minimal example, then how Coder discovers and starts dev containers either manually or automatically. Once running, the container appears as a sub-agent reachable via web terminal, SSH, or VS Code.
