---
id: "user-guides/devcontainers/troubleshooting-dev-containers#slow-container-startup"
title: "Troubleshooting dev containers"
heading: "Slow container startup"
group: "User Guides"
order: 2748
url: "/docs/user-guides/devcontainers/troubleshooting-dev-containers#slow-container-startup"
anchor: "slow-container-startup"
terms: ["slow","container","startup","offers","ways","speed","such","built","image","instead","building","dockerfile","minimizing","features","avoid","extra","build","layers","cache","invalidation","reviewing","lifecycle","scripts","start","versus","devcontainer","json","poststartcommand","postcreatecommand","takes","long","time","avoids","step","though","still","minimize","feature","executes","separate"]
hash: "9777163657e32291b549c89dc880860f072d5ef159d28b2a8ca329afc41e1a3c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"devcontainer.json","chunkId":"user-guides/devcontainers/troubleshooting-dev-containers#slow-container-startup"},{"kind":"code","literal":"postStartCommand","chunkId":"user-guides/devcontainers/troubleshooting-dev-containers#slow-container-startup"},{"kind":"code","literal":"postCreateCommand","chunkId":"user-guides/devcontainers/troubleshooting-dev-containers#slow-container-startup"}]
sources: [{"chunkId":"user-guides/devcontainers/troubleshooting-dev-containers#slow-container-startup","url":"/docs/user-guides/devcontainers/troubleshooting-dev-containers#slow-container-startup","anchor":"slow-container-startup"}]
---

Offers ways to speed up slow dev container startup, such as using a pre-built image instead of building from a Dockerfile, minimizing features to avoid extra build layers and cache invalidation, and reviewing which lifecycle scripts run on each start versus each build.
