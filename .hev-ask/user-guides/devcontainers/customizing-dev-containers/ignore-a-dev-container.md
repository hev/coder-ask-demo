---
id: "user-guides/devcontainers/customizing-dev-containers#ignore-a-dev-container"
title: "Customizing dev containers"
heading: "Ignore a dev container"
group: "User Guides"
order: 2739
url: "/docs/user-guides/devcontainers/customizing-dev-containers#ignore-a-dev-container"
anchor: "ignore-a-dev-container"
terms: ["ignore","container","describes","option","hides","coder","entirely","neither","appears","managed","monitored","useful","repository","containers","want","handle","name","image","microsoft","devcontainers","base","ubuntu","customizations","true","hide","completely","appear","manage","monitor"]
hash: "25e305cfc65f39eb049870debe2d0bfd056c6564e484e210557e2d8d9bce1d9f"
mode: "agent-primary"
facts: [{"kind":"code","literal":"{\n  \"name\": \"My Dev Container\",\n  \"image\": \"mcr.microsoft.com/devcontainers/base:ubuntu\",\n  \"customizations\": {\n    \"coder\": {\n      \"ignore\": true\n    }\n  }\n}","chunkId":"user-guides/devcontainers/customizing-dev-containers#ignore-a-dev-container"},{"kind":"code","literal":"ignore","chunkId":"user-guides/devcontainers/customizing-dev-containers#ignore-a-dev-container"},{"kind":"code","literal":"true","chunkId":"user-guides/devcontainers/customizing-dev-containers#ignore-a-dev-container"}]
sources: [{"chunkId":"user-guides/devcontainers/customizing-dev-containers#ignore-a-dev-container","url":"/docs/user-guides/devcontainers/customizing-dev-containers#ignore-a-dev-container","anchor":"ignore-a-dev-container"}]
---

Describes the ignore option that hides a dev container from Coder entirely, so it neither appears in the UI nor is managed or monitored. This is useful for repository dev containers you do not want Coder to handle.
