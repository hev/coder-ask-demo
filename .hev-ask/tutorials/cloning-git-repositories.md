---
id: "tutorials/cloning-git-repositories"
title: "Cloning Git Repositories"
heading: null
group: "Tutorials"
order: 2600
url: "/docs/tutorials/cloning-git-repositories"
anchor: null
terms: ["shows","automatically","clone","repository","workspace","first","providing","authentication","github","provider","adding","module","template","optionally","driving","coder","parameter","reuse","across","projects","source","registry","modules","version","agent","example","https","data","repo","name","display","default","value","learn","repositories","author","bruno","quaresma","august","2024"]
hash: "91fd14e11082cd2743deb76de9bca936d88988e680ab74a2bb7a27146e1033c5"
mode: "agent-primary"
facts: [{"kind":"code","literal":"module \"git-clone\" {\n  source   = \"registry.coder.com/modules/git-clone/coder\"\n  version  = \"1.0.12\"\n  agent_id = coder_agent.example.id\n  url      = \"https://github.com/coder/coder\"\n}","chunkId":"tutorials/cloning-git-repositories"},{"kind":"code","literal":"data \"coder_parameter\" \"git_repo\" {\n  name         = \"git_repo\"\n  display_name = \"Git repository\"\n  default      = \"https://github.com/coder/coder\"\n}\n\nmodule \"git-clone\" {\n  source   = \"registry.coder.com/modules/git-clone/coder\"\n  version  = \"1.0.12\"\n  agent_id = coder_agent.example.id\n  url      = data.coder_parameter.git_repo.value\n}","chunkId":"tutorials/cloning-git-repositories"},{"kind":"value","literal":"github.com","chunkId":"tutorials/cloning-git-repositories"},{"kind":"value","literal":"registry.coder.com","chunkId":"tutorials/cloning-git-repositories"}]
sources: [{"chunkId":"tutorials/cloning-git-repositories","url":"/docs/tutorials/cloning-git-repositories","anchor":null}]
---

Shows how to automatically clone a Git repository into a workspace by first providing Git authentication (e.g. via a GitHub provider) and then adding the Git Clone module to the template, optionally driving the repository URL from a Coder parameter for reuse across projects.
