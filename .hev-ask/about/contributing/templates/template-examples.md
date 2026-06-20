---
id: "about/contributing/templates#template-examples"
title: "Templates"
heading: "Template examples"
group: "About"
order: 79
url: "/docs/about/contributing/templates#template-examples"
anchor: "template-examples"
terms: ["template","examples","provides","example","snippets","provisioning","workspaces","docker","kubernetes","illustrating","resource","patterns","platform","simple","container","workspace","count","data","coder","start","image","ubuntu","name","owner","command","agent","main","init","script","token","instance","type","user","tags","based","dockercontainer","coderworkspace","startcount","coderworkspaceowner","coderagent"]
hash: "d62f44fb5c33c63f6e2a9f0b979a366002e0da1e00c76fb5ae2d0a8b652ba339"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# Simple Docker template\nresource \"docker_container\" \"workspace\" {\n  count = data.coder_workspace.me.start_count\n  image = \"ubuntu:24.04\"\n  name  = \"coder-${data.coder_workspace_owner.me.name}-${data.coder_workspace.me.name}\"\n\n  command = [\"sh\", \"-c\", coder_agent.main.init_script]\n  env     = [\"CODER_AGENT_TOKEN=${coder_agent.main.token}\"]\n}","chunkId":"about/contributing/templates#template-examples"},{"kind":"code","literal":"# AWS EC2 template\nresource \"aws_instance\" \"workspace\" {\n  count         = data.coder_workspace.me.start_count\n  ami           = data.aws_ami.ubuntu.id\n  instance_type = var.instance_type\n\n  user_data = coder_agent.main.init_script\n\n  tags = {\n    Name = \"coder-${data.coder_workspace_owner.me.name}-${data.coder_workspace.me.name}\"\n  }\n}","chunkId":"about/contributing/templates#template-examples"}]
sources: [{"chunkId":"about/contributing/templates#template-examples","url":"/docs/about/contributing/templates#template-examples","anchor":"template-examples"}]
---

Provides example template snippets for provisioning workspaces on Docker, AWS EC2, and Kubernetes, illustrating the resource patterns for each platform.
