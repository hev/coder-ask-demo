---
id: "admin/integrations/devcontainers/integration#attach-resources-to-dev-containers"
title: "Dev Containers Integration"
heading: "Attach Resources to Dev Containers"
group: "Administration"
order: 167
url: "/docs/admin/integrations/devcontainers/integration#attach-resources-to-dev-containers"
anchor: "attach-resources-to-dev-containers"
terms: ["attach","resources","containers","explains","attaching","apps","scripts","environment","variable","container","referencing","agent","also","enables","registry","modules","inside","doing","makes","terraform","managed","whose","defined","updated","place","displayapps","settings","devcontainer","json","still","apply","custom","coder","script","subagent","coderapp","coderscript","coderenv","coderdevcontainer","subagentid"]
hash: "e838799e869e47eb4d052824aa9d213afe079163a9bd98c53d33d874b0b9a742"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder_app","chunkId":"admin/integrations/devcontainers/integration#attach-resources-to-dev-containers"},{"kind":"code","literal":"coder_script","chunkId":"admin/integrations/devcontainers/integration#attach-resources-to-dev-containers"},{"kind":"code","literal":"coder_env","chunkId":"admin/integrations/devcontainers/integration#attach-resources-to-dev-containers"},{"kind":"code","literal":"coder_devcontainer","chunkId":"admin/integrations/devcontainers/integration#attach-resources-to-dev-containers"},{"kind":"code","literal":"subagent_id","chunkId":"admin/integrations/devcontainers/integration#attach-resources-to-dev-containers"},{"kind":"code","literal":"agent_id","chunkId":"admin/integrations/devcontainers/integration#attach-resources-to-dev-containers"},{"kind":"code","literal":"devcontainer.json","chunkId":"admin/integrations/devcontainers/integration#attach-resources-to-dev-containers"},{"kind":"code","literal":"displayApps","chunkId":"admin/integrations/devcontainers/integration#attach-resources-to-dev-containers"},{"kind":"code","literal":"apps","chunkId":"admin/integrations/devcontainers/integration#attach-resources-to-dev-containers"},{"kind":"value","literal":"registry.terraform.io","chunkId":"admin/integrations/devcontainers/integration#attach-resources-to-dev-containers"},{"kind":"value","literal":"registry.coder.com","chunkId":"admin/integrations/devcontainers/integration#attach-resources-to-dev-containers"},{"kind":"value","literal":"e.g","chunkId":"admin/integrations/devcontainers/integration#attach-resources-to-dev-containers"}]
sources: [{"chunkId":"admin/integrations/devcontainers/integration#attach-resources-to-dev-containers","url":"/docs/admin/integrations/devcontainers/integration#attach-resources-to-dev-containers","anchor":"attach-resources-to-dev-containers"}]
---

Explains attaching apps, scripts, and environment-variable resources to a dev container by referencing its sub-agent ID, which also enables registry modules inside dev containers. Doing so makes it a terraform-managed dev container whose sub-agent is pre-defined and updated in place; its displayApps settings from devcontainer.json still apply but custom apps from devcontainer.json do not.
