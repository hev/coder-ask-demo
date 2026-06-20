---
id: "admin/networking#coder-server"
title: "Networking"
heading: "coder server"
group: "Administration"
order: 279
url: "/docs/admin/networking#coder-server"
anchor: "coder-server"
terms: ["coder","server","explains","workspaces","users","connect","access","between","template","admins","override","site","wide","level","provider","argument","helps","debugging","agent","connectivity","https","namespace","cluster","local","registry","terraform","external","address","accessurl","there","must","dashboard","through","well","overwrite","leveraging","defining","useful","issues","workspace"]
hash: "1ef1bb6b9010e2cd01b4de589fea4df21d6a1bb30a7afbf83896d40ea279e301"
mode: "agent-primary"
facts: [{"kind":"code","literal":"provider \"coder\" {\n  url = \"https://coder.namespace.svc.cluster.local\"\n}","chunkId":"admin/networking#coder-server"},{"kind":"code","literal":"ACCESS_URL","chunkId":"admin/networking#coder-server"},{"kind":"code","literal":"url","chunkId":"admin/networking#coder-server"},{"kind":"value","literal":"url-1","chunkId":"admin/networking#coder-server"},{"kind":"value","literal":"registry.terraform.io","chunkId":"admin/networking#coder-server"}]
sources: [{"chunkId":"admin/networking#coder-server","url":"/docs/admin/networking#coder-server","anchor":"coder-server"}]
---

Explains that workspaces and users connect to the Coder server via its access URL with no NAT in between, and that template admins can override the site-wide access URL at the template level using the provider's url argument, which helps when debugging agent-to-server connectivity.
