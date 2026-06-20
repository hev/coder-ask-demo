---
id: "user-guides/devcontainers/customizing-dev-containers#custom-agent-name"
title: "Customizing dev containers"
heading: "Custom agent name"
group: "User Guides"
order: 2735
url: "/docs/user-guides/devcontainers/customizing-dev-containers#custom-agent-name"
anchor: "custom-agent-name"
terms: ["custom","agent","name","describes","overriding","default","normally","derived","workspace","folder","path","customizations","block","chosen","must","lowercase","letters","numbers","hyphens","appears","commands","dashboard","container","image","microsoft","devcontainers","base","ubuntu","coder","gets","option","contain","only"]
hash: "176f16613d4cffe5de45ac530ab940297e4a49bc1efd9b99f8c43edd144b0e9c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"{\n  \"name\": \"My Dev Container\",\n  \"image\": \"mcr.microsoft.com/devcontainers/base:ubuntu\",\n  \"customizations\": {\n    \"coder\": {\n      \"name\": \"my-custom-agent\"\n    }\n  }\n}","chunkId":"user-guides/devcontainers/customizing-dev-containers#custom-agent-name"},{"kind":"code","literal":"name","chunkId":"user-guides/devcontainers/customizing-dev-containers#custom-agent-name"},{"kind":"code","literal":"coder ssh","chunkId":"user-guides/devcontainers/customizing-dev-containers#custom-agent-name"},{"kind":"code","literal":"coder ssh my-workspace.my-custom-agent","chunkId":"user-guides/devcontainers/customizing-dev-containers#custom-agent-name"},{"kind":"value","literal":"e.g","chunkId":"user-guides/devcontainers/customizing-dev-containers#custom-agent-name"}]
sources: [{"chunkId":"user-guides/devcontainers/customizing-dev-containers#custom-agent-name","url":"/docs/user-guides/devcontainers/customizing-dev-containers#custom-agent-name","anchor":"custom-agent-name"}]
---

Describes overriding the default agent name, normally derived from the workspace folder path, with a custom name in the customizations block. The chosen name must be lowercase letters, numbers, and hyphens, and appears in SSH commands and the dashboard.
