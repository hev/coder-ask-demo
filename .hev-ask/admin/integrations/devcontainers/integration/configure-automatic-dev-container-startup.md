---
id: "admin/integrations/devcontainers/integration#configure-automatic-dev-container-startup"
title: "Dev Containers Integration"
heading: "Configure Automatic Dev Container Startup"
group: "Administration"
order: 170
url: "/docs/admin/integrations/devcontainers/integration#configure-automatic-dev-container-startup"
anchor: "configure-automatic-dev-container-startup"
terms: ["configure","automatic","container","startup","shows","resource","automatically","starts","ready","workspace","access","requiring","folder","contain","devcontainer","json","multi","repo","workspaces","multiple","resources","separate","agent","terminal","apps","coder","repository","count","data","start","home","clone","registry","terraform","coderdevcontainer","ensuring","coderworkspace","startcount","agentid","coderagent"]
hash: "4216f9c6c9f257e4edd2537ae0a96db812cbd186b4d557f56b49e180e7fe25b1"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"coder_devcontainer\" \"my-repository\" {\n  count            = data.coder_workspace.me.start_count\n  agent_id         = coder_agent.dev.id\n  workspace_folder = \"/home/coder/my-repository\"\n}","chunkId":"admin/integrations/devcontainers/integration#configure-automatic-dev-container-startup"},{"kind":"code","literal":"coder_devcontainer","chunkId":"admin/integrations/devcontainers/integration#configure-automatic-dev-container-startup"},{"kind":"code","literal":"workspace_folder","chunkId":"admin/integrations/devcontainers/integration#configure-automatic-dev-container-startup"},{"kind":"code","literal":"devcontainer.json","chunkId":"admin/integrations/devcontainers/integration#configure-automatic-dev-container-startup"},{"kind":"code","literal":"git-clone","chunkId":"admin/integrations/devcontainers/integration#configure-automatic-dev-container-startup"},{"kind":"value","literal":"registry.terraform.io","chunkId":"admin/integrations/devcontainers/integration#configure-automatic-dev-container-startup"},{"kind":"value","literal":"registry.coder.com","chunkId":"admin/integrations/devcontainers/integration#configure-automatic-dev-container-startup"}]
sources: [{"chunkId":"admin/integrations/devcontainers/integration#configure-automatic-dev-container-startup","url":"/docs/admin/integrations/devcontainers/integration#configure-automatic-dev-container-startup","anchor":"configure-automatic-dev-container-startup"}]
---

Shows how the dev container resource automatically starts a container so it is ready on workspace access, requiring the workspace folder to contain a devcontainer.json. For multi-repo workspaces, multiple dev container resources can each run as a separate sub-agent with its own terminal and apps.
