---
id: "admin/integrations/devcontainers/integration#install-the-dev-containers-cli"
title: "Dev Containers Integration"
heading: "Install the Dev Containers CLI"
group: "Administration"
order: 174
url: "/docs/admin/integrations/devcontainers/integration#install-the-dev-containers-cli"
anchor: "install-the-dev-containers-cli"
terms: ["install","containers","describes","module","ensure","installed","workspace","manual","installation","base","image","alternative","devcontainers","count","data","coder","start","source","registry","agent","coderworkspace","startcount","agentid","coderagent","alternatively","devcontainer","manually"]
hash: "1b2215dd9da17ab7bd6af294c18f591212a819b85160dc474b0a1578c91e2054"
mode: "agent-primary"
facts: [{"kind":"code","literal":"module \"devcontainers-cli\" {\n  count    = data.coder_workspace.me.start_count\n  source   = \"registry.coder.com/coder/devcontainers-cli/coder\"\n  agent_id = coder_agent.dev.id\n}","chunkId":"admin/integrations/devcontainers/integration#install-the-dev-containers-cli"},{"kind":"code","literal":"@devcontainers/cli","chunkId":"admin/integrations/devcontainers/integration#install-the-dev-containers-cli"},{"kind":"value","literal":"registry.coder.com","chunkId":"admin/integrations/devcontainers/integration#install-the-dev-containers-cli"}]
sources: [{"chunkId":"admin/integrations/devcontainers/integration#install-the-dev-containers-cli","url":"/docs/admin/integrations/devcontainers/integration#install-the-dev-containers-cli","anchor":"install-the-dev-containers-cli"}]
---

Describes using the dev containers CLI module to ensure the CLI is installed in the workspace, with manual installation in a base image as an alternative.
