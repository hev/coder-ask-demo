---
id: "tutorials/template-from-scratch#3-coder_agent"
title: "Write a Template from Scratch"
heading: "3. coder_agent"
group: "Tutorials"
order: 2699
url: "/docs/tutorials/template-from-scratch#3-coder_agent"
anchor: "3-coder_agent"
terms: ["coder","agent","resource","runs","inside","workspace","container","developers","connect","needs","curl","access","server","includes","startup","script","installs","code","environment","variables","derived","owner","authorship","metadata","blocks","surface","usage","dashboard","main","registry","terraform","visualstudio","coderagent","templates","need","create","lets","their","workspaces","compute"]
hash: "5378a7d221ada01cfb297483da1b05c16646d271e185be33a41edff635df76ca"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder_agent","chunkId":"tutorials/template-from-scratch#3-coder_agent"},{"kind":"code","literal":"curl","chunkId":"tutorials/template-from-scratch#3-coder_agent"},{"kind":"code","literal":"main.tf","chunkId":"tutorials/template-from-scratch#3-coder_agent"},{"kind":"code","literal":"startup script","chunkId":"tutorials/template-from-scratch#3-coder_agent"},{"kind":"code","literal":"coder_app","chunkId":"tutorials/template-from-scratch#3-coder_agent"},{"kind":"code","literal":"env","chunkId":"tutorials/template-from-scratch#3-coder_agent"},{"kind":"code","literal":"coder_workspace","chunkId":"tutorials/template-from-scratch#3-coder_agent"},{"kind":"code","literal":"metadata","chunkId":"tutorials/template-from-scratch#3-coder_agent"},{"kind":"value","literal":"registry.terraform.io","chunkId":"tutorials/template-from-scratch#3-coder_agent"},{"kind":"value","literal":"coder.com","chunkId":"tutorials/template-from-scratch#3-coder_agent"},{"kind":"value","literal":"code.visualstudio.com","chunkId":"tutorials/template-from-scratch#3-coder_agent"}]
sources: [{"chunkId":"tutorials/template-from-scratch#3-coder_agent","url":"/docs/tutorials/template-from-scratch#3-coder_agent","anchor":"3-coder_agent"}]
---

Add the Coder agent resource that runs inside the workspace container so developers can connect; it needs curl access to the server and includes a startup script that installs code-server, environment variables derived from the owner for git authorship, and metadata blocks that surface CPU and RAM usage in the dashboard.
