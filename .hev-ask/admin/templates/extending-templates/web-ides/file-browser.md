---
id: "admin/templates/extending-templates/web-ides#file-browser"
title: "Web IDEs and Coder Apps"
heading: "File Browser"
group: "Administration"
order: 511
url: "/docs/admin/templates/extending-templates/web-ides#file-browser"
anchor: "file-browser"
terms: ["file","browser","describes","lightweight","manager","viewing","manipulating","workspace","files","configured","agent","startup","script","coder","subdomain","access","filebrowser","registry","module","source","modules","version","main","home","githubusercontent","contents","directory","allows","view","manipulate","show","resource","coderagent","linux","arch","amd64","startupscript","coderapp","agentid","displayname"]
hash: "5e6934ae4ad5edc56262d230aeac5bb2f6b017174f6cc79f3f59477cbe0df76d"
mode: "agent-primary"
facts: [{"kind":"code","literal":"module \"filebrowser\" {\n  source   = \"registry.coder.com/modules/filebrowser/coder\"\n  version  = \"1.0.8\"\n  agent_id = coder_agent.main.id\n}","chunkId":"admin/templates/extending-templates/web-ides#file-browser"},{"kind":"code","literal":"/home/coder","chunkId":"admin/templates/extending-templates/web-ides#file-browser"},{"kind":"code","literal":"filebrowser","chunkId":"admin/templates/extending-templates/web-ides#file-browser"},{"kind":"value","literal":"registry.coder.com","chunkId":"admin/templates/extending-templates/web-ides#file-browser"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/templates/extending-templates/web-ides#file-browser"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/templates/extending-templates/web-ides#file-browser"},{"kind":"value","literal":"file-browser.png","chunkId":"admin/templates/extending-templates/web-ides#file-browser"}]
sources: [{"chunkId":"admin/templates/extending-templates/web-ides#file-browser","url":"/docs/admin/templates/extending-templates/web-ides#file-browser","anchor":"file-browser"}]
---

Describes File Browser, a lightweight web file manager for viewing and manipulating workspace files, configured via an agent startup script and coder_app with subdomain access, or via the filebrowser registry module.
