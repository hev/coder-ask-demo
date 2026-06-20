---
id: "admin/networking/wildcard-access-url#template-configuration"
title: "Wildcard Access URL"
heading: "Template Configuration"
group: "Administration"
order: 306
url: "/docs/admin/networking/wildcard-access-url#template-configuration"
anchor: "template-configuration"
terms: ["template","configuration","shows","enabling","subdomain","applications","setting","attribute","workspace","resource","coder","code","server","agent","main","slug","display","name","http","localhost","8080","icon","true","share","owner","templates","enable","parameter","coderapp","agentid","coderagent","displayname"]
hash: "479c99208b469e163aaf73e79697aaaf295799ed96f483bbe81a1087c8f906dc"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"coder_app\" \"code-server\" {\n  agent_id     = coder_agent.main.id\n  slug         = \"code-server\"\n  display_name = \"VS Code\"\n  url          = \"http://localhost:8080\"\n  icon         = \"/icon/code.svg\"\n  subdomain    = true\n  share        = \"owner\"\n}","chunkId":"admin/networking/wildcard-access-url#template-configuration"},{"kind":"code","literal":"subdomain","chunkId":"admin/networking/wildcard-access-url#template-configuration"}]
sources: [{"chunkId":"admin/networking/wildcard-access-url#template-configuration","url":"/docs/admin/networking/wildcard-access-url#template-configuration","anchor":"template-configuration"}]
---

Shows enabling subdomain applications in a template by setting the subdomain attribute on a workspace app resource.
