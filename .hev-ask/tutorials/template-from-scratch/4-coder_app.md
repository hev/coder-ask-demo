---
id: "tutorials/template-from-scratch#4-coder_app"
title: "Write a Template from Scratch"
heading: "4. coder_app"
group: "Tutorials"
order: 2700
url: "/docs/tutorials/template-from-scratch#4-coder_app"
anchor: "4-coder_app"
terms: ["coder","resource","make","installed","code","server","accessible","dashboard","shows","resources","also","link","external","sites","such","documentation","cloud","consoles","agent","main","slug","display","name","http","localhost","13337","folder","home","local","username","icon","subdomain","false","share","owner","healthcheck","healthz","interval","threshold","emojis"]
hash: "233c37eae43393c7b75283e9a225d2481357e65ce307ef32729a262e615f8a8a"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"coder_app\" \"code-server\" {\n  agent_id     = coder_agent.main.id\n  slug         = \"code-server\"\n  display_name = \"code-server\"\n  url          = \"http://localhost:13337/?folder=/home/${local.username}\"\n  icon         = \"/icon/code.svg\"\n  subdomain    = false\n  share        = \"owner\"\n\n  healthcheck {\n    url       = \"http://localhost:13337/healthz\"\n    interval  = 5\n    threshold = 6\n  }\n}","chunkId":"tutorials/template-from-scratch#4-coder_app"},{"kind":"code","literal":"resource \"coder_app\" \"coder-server-doc\" {\n  agent_id     = coder_agent.main.id\n  icon         = \"/emojis/1f4dd.png\"\n  slug         = \"getting-started\"\n  url          = \"https://coder.com/docs/code-server\"\n  external     = true\n}","chunkId":"tutorials/template-from-scratch#4-coder_app"},{"kind":"code","literal":"coder_app","chunkId":"tutorials/template-from-scratch#4-coder_app"},{"kind":"code","literal":"startup_script","chunkId":"tutorials/template-from-scratch#4-coder_app"},{"kind":"value","literal":"registry.terraform.io","chunkId":"tutorials/template-from-scratch#4-coder_app"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"tutorials/template-from-scratch#4-coder_app"},{"kind":"value","literal":"v2.34.3","chunkId":"tutorials/template-from-scratch#4-coder_app"},{"kind":"value","literal":"workspace-apps.png","chunkId":"tutorials/template-from-scratch#4-coder_app"},{"kind":"value","literal":"coder.com","chunkId":"tutorials/template-from-scratch#4-coder_app"}]
sources: [{"chunkId":"tutorials/template-from-scratch#4-coder_app","url":"/docs/tutorials/template-from-scratch#4-coder_app","anchor":"4-coder_app"}]
---

Add a Coder app resource to make the installed code-server web IDE accessible from the dashboard, and shows that app resources can also link to external sites such as documentation or cloud consoles.
