---
id: "admin/templates/extending-templates#code-server"
title: "Extending Templates"
heading: "code-server"
group: "Administration"
order: 404
url: "/docs/admin/templates/extending-templates#code-server"
anchor: "code-server"
terms: ["code","server","shows","coder","resource","configuration","exposing","browser","workspace","agent","main","slug","display","name","http","localhost","13337","folder","home","local","username","icon","subdomain","false","share","owner","coderapp","agentid","coderagent","displayname"]
hash: "1a7a45eae32469603b503d47e1d3313e7b4e63a3d9938fbb0298473ef7448e87"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"coder_app\" \"code-server\" {\n  agent_id     = coder_agent.main.id\n  slug         = \"code-server\"\n  display_name = \"code-server\"\n  url          = \"http://localhost:13337/?folder=/home/${local.username}\"\n  icon         = \"/icon/code.svg\"\n  subdomain    = false\n  share        = \"owner\"\n}","chunkId":"admin/templates/extending-templates#code-server"}]
sources: [{"chunkId":"admin/templates/extending-templates#code-server","url":"/docs/admin/templates/extending-templates#code-server","anchor":"code-server"}]
---

Shows a coder_app resource configuration for exposing code-server (VS Code in the browser) in a workspace.
