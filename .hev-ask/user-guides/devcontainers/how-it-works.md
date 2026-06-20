---
id: "user-guides/devcontainers#how-it-works"
title: "Dev Containers"
heading: "How it works"
group: "User Guides"
order: 2729
url: "/docs/user-guides/devcontainers#how-it-works"
anchor: "how-it-works"
terms: ["works","describes","sequence","coder","follows","workspace","containers","support","starts","optionally","creating","agent","template","resources","initializing","docker","detecting","configurations","building","automatically","auto","start","also","explains","container","gets","sanitized","name","derived","folder","overridden","devcontainer","devcontainers","script","home","json","github","integration","uses","command"]
hash: "47332481088cb512f6a50a67b651127503147bc1dd9d26673f62220d102285b1"
mode: "agent-primary"
facts: [{"kind":"code","literal":"devcontainer","chunkId":"user-guides/devcontainers#how-it-works"},{"kind":"code","literal":"@devcontainers/cli","chunkId":"user-guides/devcontainers#how-it-works"},{"kind":"code","literal":"coder_app","chunkId":"user-guides/devcontainers#how-it-works"},{"kind":"code","literal":"coder_script","chunkId":"user-guides/devcontainers#how-it-works"},{"kind":"code","literal":"coder_env","chunkId":"user-guides/devcontainers#how-it-works"},{"kind":"code","literal":"coder_devcontainer","chunkId":"user-guides/devcontainers#how-it-works"},{"kind":"code","literal":"/home/coder/my-app","chunkId":"user-guides/devcontainers#how-it-works"},{"kind":"code","literal":"my-app","chunkId":"user-guides/devcontainers#how-it-works"},{"kind":"code","literal":"devcontainer.json","chunkId":"user-guides/devcontainers#how-it-works"},{"kind":"value","literal":"github.com","chunkId":"user-guides/devcontainers#how-it-works"}]
sources: [{"chunkId":"user-guides/devcontainers#how-it-works","url":"/docs/user-guides/devcontainers#how-it-works","anchor":"how-it-works"}]
---

Describes the sequence Coder follows when a workspace with Dev Containers support starts: optionally pre-creating a sub-agent from template resources, initializing Docker, detecting configurations, and building containers automatically when auto-start is set. Also explains that each dev container gets a sanitized agent name derived from its workspace folder, which can be overridden.
