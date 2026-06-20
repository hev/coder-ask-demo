---
id: "admin/integrations/devcontainers/integration#enable-dev-containers-integration"
title: "Dev Containers Integration"
heading: "Enable Dev Containers Integration"
group: "Administration"
order: 171
url: "/docs/admin/integrations/devcontainers/integration#enable-dev-containers-integration"
anchor: "enable-dev-containers-integration"
terms: ["enable","containers","integration","notes","enabled","default","coder","later","requiring","environment","variables","unless","want","change","behavior","shows","explicitly","disable","variable","resource","docker","container","workspace","count","data","start","image","codercom","dogfood","latest","agent","devcontainers","false","other","configuration","need","coderagentdevcontainersenable","dockercontainer","coderworkspace","startcount"]
hash: "08fbf896432a6d29aed153f71a1abf4929745cbb140b2e1a74bda9ce834f4631"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"docker_container\" \"workspace\" {\n  count = data.coder_workspace.me.start_count\n  image = \"codercom/oss-dogfood:latest\"\n  env = [\n    \"CODER_AGENT_DEVCONTAINERS_ENABLE=false\",  # Explicitly disable\n    # ... Other environment variables.\n  ]\n  # ... Other container configuration.\n}","chunkId":"admin/integrations/devcontainers/integration#enable-dev-containers-integration"},{"kind":"code","literal":"CODER_AGENT_DEVCONTAINERS_ENABLE","chunkId":"admin/integrations/devcontainers/integration#enable-dev-containers-integration"},{"kind":"code","literal":"false","chunkId":"admin/integrations/devcontainers/integration#enable-dev-containers-integration"},{"kind":"value","literal":"2.24.0","chunkId":"admin/integrations/devcontainers/integration#enable-dev-containers-integration"}]
sources: [{"chunkId":"admin/integrations/devcontainers/integration#enable-dev-containers-integration","url":"/docs/admin/integrations/devcontainers/integration#enable-dev-containers-integration","anchor":"enable-dev-containers-integration"}]
---

Notes the Dev Containers integration is enabled by default in Coder 2.24.0 and later, requiring no environment variables unless you want to change behavior, and shows how to explicitly disable it via an environment variable.
