---
id: "user-guides/workspace-access/antigravity#template-configuration"
title: "Antigravity"
heading: "Template configuration"
group: "User Guides"
order: 2785
url: "/docs/user-guides/workspace-access/antigravity#template-configuration"
anchor: "template-configuration"
terms: ["template","configuration","shows","administrator","antigravity","click","workspace","including","module","coder","registry","count","data","start","source","version","agent","example","folder","home","project","coderworkspace","startcount","agentid","coderagent"]
hash: "35962f9e8ff1b35a10faa20c1745861e6a3f646f506c3011e973685916e48922"
mode: "agent-primary"
facts: [{"kind":"code","literal":"module \"antigravity\" {\n  count    = data.coder_workspace.me.start_count\n  source   = \"registry.coder.com/coder/antigravity/coder\"\n  version  = \"1.0.0\"\n  agent_id = coder_agent.example.id\n  folder   = \"/home/coder/project\"\n}","chunkId":"user-guides/workspace-access/antigravity#template-configuration"},{"kind":"value","literal":"registry.coder.com","chunkId":"user-guides/workspace-access/antigravity#template-configuration"}]
sources: [{"chunkId":"user-guides/workspace-access/antigravity#template-configuration","url":"/docs/user-guides/workspace-access/antigravity#template-configuration","anchor":"template-configuration"}]
---

Shows how an administrator can add Antigravity as a one-click workspace app by including the Antigravity module from the Coder registry in a template.
