---
id: "admin/templates/extending-templates/environment-variables#basic-usage"
title: "Environment Variables"
heading: "Basic usage"
group: "Administration"
order: 433
url: "/docs/admin/templates/extending-templates/environment-variables#basic-usage"
anchor: "basic-usage"
terms: ["basic","usage","shows","coder","resource","sets","single","variable","specified","agent","notes","multiple","resources","target","same","linux","arch","amd64","path","name","gopath","value","home","coderagent","coderenv","agentid","environment","define","targeting"]
hash: "3fa6d63875db7828bd8edf122daa2519d29e09a95adf9c0bf48fc476e4e95ddd"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"coder_agent\" \"dev\" {\n  os   = \"linux\"\n  arch = \"amd64\"\n}\n\nresource \"coder_env\" \"go_path\" {\n  agent_id = coder_agent.dev.id\n  name     = \"GOPATH\"\n  value    = \"/home/coder/go\"\n}","chunkId":"admin/templates/extending-templates/environment-variables#basic-usage"},{"kind":"code","literal":"coder_env","chunkId":"admin/templates/extending-templates/environment-variables#basic-usage"}]
sources: [{"chunkId":"admin/templates/extending-templates/environment-variables#basic-usage","url":"/docs/admin/templates/extending-templates/environment-variables#basic-usage","anchor":"basic-usage"}]
---

Shows basic usage where each coder_env resource sets a single variable on a specified agent, and notes that multiple coder_env resources can target the same agent.
