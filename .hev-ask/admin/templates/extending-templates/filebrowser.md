---
id: "admin/templates/extending-templates#filebrowser"
title: "Extending Templates"
heading: "Filebrowser"
group: "Administration"
order: 407
url: "/docs/admin/templates/extending-templates#filebrowser"
anchor: "filebrowser"
terms: ["filebrowser","shows","coder","resource","configuration","exposing","workspace","agent","main","display","name","file","browser","slug","http","localhost","13339","icon","database","subdomain","true","share","owner","coderapp","agentid","coderagent","displayname"]
hash: "c6e9d3550a7c2b59b943dad643b24e2047a093a41578b8bf8cbb65687b1cefab"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"coder_app\" \"filebrowser\" {\n  agent_id     = coder_agent.main.id\n  display_name = \"file browser\"\n  slug         = \"filebrowser\"\n  url          = \"http://localhost:13339\"\n  icon         = \"/icon/database.svg\"\n  subdomain    = true\n  share        = \"owner\"\n}","chunkId":"admin/templates/extending-templates#filebrowser"}]
sources: [{"chunkId":"admin/templates/extending-templates#filebrowser","url":"/docs/admin/templates/extending-templates#filebrowser","anchor":"filebrowser"}]
---

Shows a coder_app resource configuration for exposing Filebrowser in a workspace.
