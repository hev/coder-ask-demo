---
id: "admin/integrations/devcontainers/envbuilder/add-envbuilder#dev-container-lifecycle-scripts"
title: "Add an Envbuilder template"
heading: "Dev container lifecycle scripts"
group: "Administration"
order: 154
url: "/docs/admin/integrations/devcontainers/envbuilder/add-envbuilder#dev-container-lifecycle-scripts"
anchor: "dev-container-lifecycle-scripts"
terms: ["container","lifecycle","scripts","time","starts","example","fetch","update","project","dependencies","before","these","managed","developers","rather","administrators","oncreatecommand","updatecontentcommand","postcreatecommand","poststartcommand","started","could","user","begins","workspace"]
hash: "c0e617716c6ed5468af9f94205ffac6d5cd77590ac1af1f0ef994f20b3c5f42f"
mode: "agent-primary"
facts: [{"kind":"code","literal":"onCreateCommand","chunkId":"admin/integrations/devcontainers/envbuilder/add-envbuilder#dev-container-lifecycle-scripts"},{"kind":"code","literal":"updateContentCommand","chunkId":"admin/integrations/devcontainers/envbuilder/add-envbuilder#dev-container-lifecycle-scripts"},{"kind":"code","literal":"postCreateCommand","chunkId":"admin/integrations/devcontainers/envbuilder/add-envbuilder#dev-container-lifecycle-scripts"},{"kind":"code","literal":"postStartCommand","chunkId":"admin/integrations/devcontainers/envbuilder/add-envbuilder#dev-container-lifecycle-scripts"}]
sources: [{"chunkId":"admin/integrations/devcontainers/envbuilder/add-envbuilder#dev-container-lifecycle-scripts","url":"/docs/admin/integrations/devcontainers/envbuilder/add-envbuilder#dev-container-lifecycle-scripts","anchor":"dev-container-lifecycle-scripts"}]
---

Dev container lifecycle scripts run each time the container starts and can be used, for example, to fetch or update project dependencies before use. These scripts are managed by project developers rather than administrators.
