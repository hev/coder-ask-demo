---
id: "user-guides/devcontainers/working-with-dev-containers#ssh-access"
title: "Working with dev containers"
heading: "SSH access"
group: "User Guides"
order: 2756
url: "/docs/user-guides/devcontainers/working-with-dev-containers#ssh-access"
anchor: "ssh-access"
terms: ["access","describes","container","agent","name","both","through","coder","standard","openssh","after","generating","config","entries","generated","wildcard","host","entry","matches","workspaces","their","agents","hostname","suffix","configurable","workspace","project","home","rsync","derived","folder","becomes","find","names","dashboard","naming","details","simplest","example","connect"]
hash: "7fa604bfd9c74b4c83b02f8b71039a73df5122343693ac3b5294efe6725f068e"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder ssh \u003cworkspace\u003e.\u003cagent\u003e","chunkId":"user-guides/devcontainers/working-with-dev-containers#ssh-access"},{"kind":"code","literal":"coder ssh my-workspace.my-project","chunkId":"user-guides/devcontainers/working-with-dev-containers#ssh-access"},{"kind":"code","literal":"coder ssh my-workspace","chunkId":"user-guides/devcontainers/working-with-dev-containers#ssh-access"},{"kind":"code","literal":"coder config-ssh","chunkId":"user-guides/devcontainers/working-with-dev-containers#ssh-access"},{"kind":"code","literal":"ssh my-project.my-workspace.me.coder","chunkId":"user-guides/devcontainers/working-with-dev-containers#ssh-access"},{"kind":"code","literal":"/home/coder/my-project","chunkId":"user-guides/devcontainers/working-with-dev-containers#ssh-access"},{"kind":"code","literal":"my-project","chunkId":"user-guides/devcontainers/working-with-dev-containers#ssh-access"},{"kind":"code","literal":"coder ssh","chunkId":"user-guides/devcontainers/working-with-dev-containers#ssh-access"},{"kind":"code","literal":"my-workspace","chunkId":"user-guides/devcontainers/working-with-dev-containers#ssh-access"},{"kind":"code","literal":".coder","chunkId":"user-guides/devcontainers/working-with-dev-containers#ssh-access"},{"kind":"code","literal":"coder config-ssh --hostname-suffix","chunkId":"user-guides/devcontainers/working-with-dev-containers#ssh-access"},{"kind":"code","literal":"rsync","chunkId":"user-guides/devcontainers/working-with-dev-containers#ssh-access"},{"kind":"code","literal":"scp","chunkId":"user-guides/devcontainers/working-with-dev-containers#ssh-access"},{"kind":"value","literal":"e.g","chunkId":"user-guides/devcontainers/working-with-dev-containers#ssh-access"}]
sources: [{"chunkId":"user-guides/devcontainers/working-with-dev-containers#ssh-access","url":"/docs/user-guides/devcontainers/working-with-dev-containers#ssh-access","anchor":"ssh-access"}]
---

Describes SSH access to a dev container by its agent name, both through the Coder CLI and through standard OpenSSH after generating SSH config entries. The generated wildcard host entry matches all workspaces and their sub-agents, and the hostname suffix is configurable.
