---
id: "admin/templates/extending-templates#zed"
title: "Extending Templates"
heading: "Zed"
group: "Administration"
order: 411
url: "/docs/admin/templates/extending-templates#zed"
anchor: "zed"
terms: ["shows","coder","resource","configuration","launching","editor","points","module","registry","more","apps","agent","main","slug","display","name","external","true","data","workspace","icon","coderapp","agentid","coderagent","displayname","coderworkspace","check","additional","team","community"]
hash: "57fa0754e1c6c9b48e18cf308303891187acb3f0dd3d7e3937d20d1dc726f8af"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"coder_app\" \"zed\" {\n    agent_id = coder_agent.main.id\n    slug          = \"slug\"\n    display_name  = \"Zed\"\n    external = true\n    url      = \"zed://ssh/coder.${data.coder_workspace.me.name}\"\n    icon     = \"/icon/zed.svg\"\n}","chunkId":"admin/templates/extending-templates#zed"},{"kind":"value","literal":"registry.coder.com","chunkId":"admin/templates/extending-templates#zed"}]
sources: [{"chunkId":"admin/templates/extending-templates#zed","url":"/docs/admin/templates/extending-templates#zed","anchor":"zed"}]
---

Shows a coder_app resource configuration for launching the Zed editor over SSH, and points to the module registry for more apps.
