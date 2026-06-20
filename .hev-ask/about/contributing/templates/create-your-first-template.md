---
id: "about/contributing/templates#create-your-first-template"
title: "Templates"
heading: "Create your first template"
group: "About"
order: 72
url: "/docs/about/contributing/templates#create-your-first-template"
anchor: "create-your-first-template"
terms: ["create","first","template","walks","through","creating","setting","contributor","namespace","directory","building","terraform","configuration","coder","data","sources","agent","registry","modules","infrastructure","resources","documenting","features","requirements","usage","customization","troubleshooting","mkdir","username","images","curl","avatar","https","github","display","name","brief","description","linkedin","website"]
hash: "52332f6ca67872463a0cc8fa79f4a93016936922dafaf7caeaf063fdfeaa6337"
mode: "agent-primary"
facts: [{"kind":"code","literal":"mkdir -p registry/[your-username]\nmkdir -p registry/[your-username]/.images","chunkId":"about/contributing/templates#create-your-first-template"},{"kind":"code","literal":"curl -o registry/[your-username]/.images/avatar.png https://github.com/[your-username].png","chunkId":"about/contributing/templates#create-your-first-template"},{"kind":"code","literal":"---\ndisplay_name: \"Your Name\"\nbio: \"Brief description of what you do\"\ngithub: \"your-username\"\navatar: \"./.images/avatar.png\"\nlinkedin: \"https://www.linkedin.com/in/your-username\"\nwebsite: \"https://your-website.com\"\nsupport_email: \"support@your-domain.com\"\nstatus: \"community\"\n---\n\n# Your Name\n\nBrief description of who you are and what you do.","chunkId":"about/contributing/templates#create-your-first-template"},{"kind":"code","literal":"mkdir -p registry/[your-username]/templates/[template-name]\ncd registry/[your-username]/templates/[template-name]","chunkId":"about/contributing/templates#create-your-first-template"},{"kind":"code","literal":"avatar.png","chunkId":"about/contributing/templates#create-your-first-template"},{"kind":"code","literal":"registry/[your-username]/README.md","chunkId":"about/contributing/templates#create-your-first-template"},{"kind":"code","literal":"linkedin","chunkId":"about/contributing/templates#create-your-first-template"},{"kind":"code","literal":"website","chunkId":"about/contributing/templates#create-your-first-template"},{"kind":"code","literal":"support_email","chunkId":"about/contributing/templates#create-your-first-template"},{"kind":"code","literal":"main.tf","chunkId":"about/contributing/templates#create-your-first-template"},{"kind":"code","literal":"README.md","chunkId":"about/contributing/templates#create-your-first-template"}]
sources: [{"chunkId":"about/contributing/templates#create-your-first-template","url":"/docs/about/contributing/templates#create-your-first-template","anchor":"create-your-first-template"}]
---

Walks through creating a first template end to end: setting up a contributor namespace, creating the template directory, building the Terraform configuration with Coder data sources, agent, registry modules, and infrastructure resources, and documenting it with features, requirements, usage, customization, and troubleshooting.
