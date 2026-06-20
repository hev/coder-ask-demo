---
id: "admin/templates/extending-templates#workspace-agents"
title: "Extending Templates"
heading: "Workspace agents"
group: "Administration"
order: 410
url: "/docs/admin/templates/extending-templates#workspace-agents"
anchor: "workspace-agents"
terms: ["workspace","agents","explains","template","must","include","coder","agent","users","connect","port","forwarding","ides","report","metadata","requires","compute","resource","processes","spawn","multiple","associate","several","containers","linux","arch","amd64","display","apps","vscode","true","registry","terraform","githubusercontent","healthy","coderagent","associated","facilitate","connections","also"]
hash: "b68747201e41cec188f68c703d351b47fa0035ac4d57e471ddda94e2df1556ec"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"coder_agent\" \"dev\" {\n  os   = \"linux\"\n  arch = \"amd64\"\n  dir  = \"/workspace\"\n  display_apps {\n    vscode = true\n  }\n}","chunkId":"admin/templates/extending-templates#workspace-agents"},{"kind":"code","literal":"coder_agent","chunkId":"admin/templates/extending-templates#workspace-agents"},{"kind":"value","literal":"registry.terraform.io","chunkId":"admin/templates/extending-templates#workspace-agents"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/templates/extending-templates#workspace-agents"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/templates/extending-templates#workspace-agents"},{"kind":"value","literal":"healthy-workspace-agent.png","chunkId":"admin/templates/extending-templates#workspace-agents"}]
sources: [{"chunkId":"admin/templates/extending-templates#workspace-agents","url":"/docs/admin/templates/extending-templates#workspace-agents","anchor":"workspace-agents"}]
---

Explains that a template must include a coder_agent so users can connect via SSH, port forwarding, and IDEs and so the workspace can report metadata; the agent requires a compute resource to run, all workspace processes spawn from it, and multiple agents can be used to associate several containers or VMs with one workspace.
