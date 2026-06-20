---
id: "admin/templates/extending-templates/web-ides#vs-code-web"
title: "Web IDEs and Coder Apps"
heading: "VS Code Web"
group: "Administration"
order: 516
url: "/docs/admin/templates/extending-templates/web-ides#vs-code-web"
anchor: "vs-code-web"
terms: ["code","describes","adding","serve","command","either","vscode","registry","module","installing","startup","script","corresponding","coder","recommending","subdomain","access","while","noting","subpath","mode","supported","server","base","path","flag","source","modules","version","agent","main","accept","license","true","supports","launching","local","client","options","install"]
hash: "dd887c622e7d83885bbc3be723f5240c7efa87f58a2b908f7942289d1c0c6de9"
mode: "agent-primary"
facts: [{"kind":"code","literal":"module \"vscode-web\" {\n     source         = \"registry.coder.com/modules/vscode-web/coder\"\n     version        = \"1.0.14\"\n     agent_id       = coder_agent.main.id\n     accept_license = true\n   }","chunkId":"admin/templates/extending-templates/web-ides#vs-code-web"},{"kind":"code","literal":"code serve-web","chunkId":"admin/templates/extending-templates/web-ides#vs-code-web"},{"kind":"code","literal":"startup_script","chunkId":"admin/templates/extending-templates/web-ides#vs-code-web"},{"kind":"code","literal":"coder_app","chunkId":"admin/templates/extending-templates/web-ides#vs-code-web"},{"kind":"value","literal":"registry.coder.com","chunkId":"admin/templates/extending-templates/web-ides#vs-code-web"},{"kind":"value","literal":"1.82.0","chunkId":"admin/templates/extending-templates/web-ides#vs-code-web"}]
sources: [{"chunkId":"admin/templates/extending-templates/web-ides#vs-code-web","url":"/docs/admin/templates/extending-templates/web-ides#vs-code-web","anchor":"vs-code-web"}]
---

Describes adding VS Code Web (via the code serve-web command) either with the vscode-web registry module or by installing it in the startup script with a corresponding coder_app, recommending subdomain access while noting subpath mode is now supported via a server base path flag.
