---
id: "admin/infrastructure/architecture#primary-components"
title: "Architecture"
heading: "Primary components"
group: "Administration"
order: 109
url: "/docs/admin/infrastructure/architecture#primary-components"
anchor: "primary-components"
terms: ["primary","components","describes","coder","control","plane","connects","workspaces","provisioners","users","only","service","talks","postgresql","provisioner","executes","terraform","sets","cloud","resources","agents","inside","provide","port","forwarding","liveness","checks","startup","automation","server","code","script","coderd","created","running","thin","stores","state","postgres","communicates"]
hash: "224c4ca805b521c4e964a11a6124e45c41b8a891b63480f6e5fb23aa3d156382"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder server","chunkId":"admin/infrastructure/architecture#primary-components"},{"kind":"code","literal":"code-server","chunkId":"admin/infrastructure/architecture#primary-components"},{"kind":"code","literal":"terraform","chunkId":"admin/infrastructure/architecture#primary-components"},{"kind":"code","literal":"startup_script","chunkId":"admin/infrastructure/architecture#primary-components"},{"kind":"value","literal":"e.g","chunkId":"admin/infrastructure/architecture#primary-components"}]
sources: [{"chunkId":"admin/infrastructure/architecture#primary-components","url":"/docs/admin/infrastructure/architecture#primary-components","anchor":"primary-components"}]
---

Describes Coder's primary components: the control plane that connects workspaces, provisioners, and users and is the only service that talks to PostgreSQL; the provisioner that executes Terraform; workspaces as sets of cloud resources; and agents that run inside workspaces to provide SSH, port forwarding, liveness checks, and startup automation.
