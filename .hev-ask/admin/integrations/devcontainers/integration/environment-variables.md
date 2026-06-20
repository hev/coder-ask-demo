---
id: "admin/integrations/devcontainers/integration#environment-variables"
title: "Dev Containers Integration"
heading: "Environment Variables"
group: "Administration"
order: 172
url: "/docs/admin/integrations/devcontainers/integration#environment-variables"
anchor: "environment-variables"
terms: ["environment","variables","documents","controlling","container","behavior","master","enable","toggle","default","since","project","discovery","autostart","scans","agent","working","directory","repositories","looks","devcontainer","json","files","respects","gitignore","surfaces","results","coder","devcontainers","true","false","following","control","workspace","both","coderagentdevcontainersenable","coderagentdevcontainersprojectdiscoveryenable","enabled","typically","need"]
hash: "bc7cf0f33e8ec1756d3b171378682a7830958ae00fe6d33b10eb9f3047a32990"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_AGENT_DEVCONTAINERS_ENABLE","chunkId":"admin/integrations/devcontainers/integration#environment-variables"},{"kind":"code","literal":"CODER_AGENT_DEVCONTAINERS_PROJECT_DISCOVERY_ENABLE","chunkId":"admin/integrations/devcontainers/integration#environment-variables"},{"kind":"code","literal":"true","chunkId":"admin/integrations/devcontainers/integration#environment-variables"},{"kind":"code","literal":"false","chunkId":"admin/integrations/devcontainers/integration#environment-variables"},{"kind":"code","literal":"directory","chunkId":"admin/integrations/devcontainers/integration#environment-variables"},{"kind":"code","literal":"coder_agent","chunkId":"admin/integrations/devcontainers/integration#environment-variables"},{"kind":"code","literal":"devcontainer.json","chunkId":"admin/integrations/devcontainers/integration#environment-variables"},{"kind":"code","literal":".gitignore","chunkId":"admin/integrations/devcontainers/integration#environment-variables"},{"kind":"code","literal":"coder_devcontainer","chunkId":"admin/integrations/devcontainers/integration#environment-variables"},{"kind":"value","literal":"v2.24.0","chunkId":"admin/integrations/devcontainers/integration#environment-variables"},{"kind":"value","literal":"v2.25.0","chunkId":"admin/integrations/devcontainers/integration#environment-variables"}]
sources: [{"chunkId":"admin/integrations/devcontainers/integration#environment-variables","url":"/docs/admin/integrations/devcontainers/integration#environment-variables","anchor":"environment-variables"}]
---

Documents the environment variables controlling dev container behavior: the master enable toggle (default on, since v2.24.0), project-discovery enable (default on, since v2.25.0), and discovery autostart (default off, since v2.25.0). Project discovery scans the agent's working directory for Git repositories, looks for devcontainer.json files, respects .gitignore, and surfaces results in the UI.
