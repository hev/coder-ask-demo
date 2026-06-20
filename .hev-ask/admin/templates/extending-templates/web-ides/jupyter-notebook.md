---
id: "admin/templates/extending-templates/web-ides#jupyter-notebook"
title: "Web IDEs and Coder Apps"
heading: "Jupyter Notebook"
group: "Administration"
order: 512
url: "/docs/admin/templates/extending-templates/web-ides#jupyter-notebook"
anchor: "jupyter-notebook"
terms: ["jupyter","notebook","shows","installing","workspace","module","coder","registry","source","modules","version","agent","example","githubusercontent","install","agentid","coderagent"]
hash: "eb237938d34b165e914db496d13e73d9119225f46c68362ba3e6335a34b54dc1"
mode: "agent-primary"
facts: [{"kind":"code","literal":"module \"jupyter-notebook\" {\n  source   = \"registry.coder.com/modules/jupyter-notebook/coder\"\n  version  = \"1.0.19\"\n  agent_id = coder_agent.example.id\n}","chunkId":"admin/templates/extending-templates/web-ides#jupyter-notebook"},{"kind":"value","literal":"registry.coder.com","chunkId":"admin/templates/extending-templates/web-ides#jupyter-notebook"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/templates/extending-templates/web-ides#jupyter-notebook"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/templates/extending-templates/web-ides#jupyter-notebook"},{"kind":"value","literal":"jupyter-notebook.png","chunkId":"admin/templates/extending-templates/web-ides#jupyter-notebook"}]
sources: [{"chunkId":"admin/templates/extending-templates/web-ides#jupyter-notebook","url":"/docs/admin/templates/extending-templates/web-ides#jupyter-notebook","anchor":"jupyter-notebook"}]
---

Shows installing Jupyter Notebook in a workspace using the jupyter-notebook module from the Coder registry.
