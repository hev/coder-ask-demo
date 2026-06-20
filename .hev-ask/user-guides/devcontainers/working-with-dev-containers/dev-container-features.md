---
id: "user-guides/devcontainers/working-with-dev-containers#dev-container-features"
title: "Working with dev containers"
heading: "Dev container features"
group: "User Guides"
order: 2752
url: "/docs/user-guides/devcontainers/working-with-dev-containers#dev-container-features"
anchor: "dev-container-features"
terms: ["container","features","explains","standard","configuration","coder","also","maintains","repository","enhance","development","experience","illustrated","code","server","feature","ghcr","devcontainer","port","13337","host","json","containers","github","file","example"]
hash: "2c0a775d80675deb6ff40a305dd959403b40ecf027538039dca63c2d064e9525"
mode: "agent-primary"
facts: [{"kind":"code","literal":"{\n  \"features\": {\n    \"ghcr.io/coder/devcontainer-features/code-server:1\": {\n      \"port\": 13337,\n      \"host\": \"0.0.0.0\"\n    }\n  }\n}","chunkId":"user-guides/devcontainers/working-with-dev-containers#dev-container-features"},{"kind":"code","literal":"devcontainer.json","chunkId":"user-guides/devcontainers/working-with-dev-containers#dev-container-features"},{"kind":"value","literal":"containers.dev","chunkId":"user-guides/devcontainers/working-with-dev-containers#dev-container-features"},{"kind":"value","literal":"github.com","chunkId":"user-guides/devcontainers/working-with-dev-containers#dev-container-features"}]
sources: [{"chunkId":"user-guides/devcontainers/working-with-dev-containers#dev-container-features","url":"/docs/user-guides/devcontainers/working-with-dev-containers#dev-container-features","anchor":"dev-container-features"}]
---

Explains that you can use standard dev container features in your configuration and that Coder also maintains its own repository of features to enhance the development experience, illustrated with the code-server feature.
