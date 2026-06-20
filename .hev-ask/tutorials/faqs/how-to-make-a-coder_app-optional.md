---
id: "tutorials/faqs#how-to-make-a-coder_app-optional"
title: "FAQs"
heading: "How to make a coder_app optional?"
group: "Tutorials"
order: 2628
url: "/docs/tutorials/faqs#how-to-make-a-coder_app-optional"
anchor: "how-to-make-a-coder_app-optional"
terms: ["make","coder","optional","walks","through","making","workspace","adding","boolean","parameter","conditionally","installing","starting","tool","startup","script","terraform","count","meta","argument","resource","created","only","true","data","code","server","name","want","description","browser","type","bool","default","false","mutable","icon","order","install","start"]
hash: "b44923cc8c1df8b8ef6fcb787c521afcbd829887693e6dd392a0a3aa706c0d95"
mode: "agent-primary"
facts: [{"kind":"code","literal":"data \"coder_parameter\" \"code_server\" {\n        name        = \"Do you want code-server in your workspace?\"\n        description = \"Use VS Code in a browser.\"\n        type        = \"bool\"\n        default     = false\n        mutable     = true\n        icon        = \"/icon/code.svg\"\n        order       = 6\n    }","chunkId":"tutorials/faqs#how-to-make-a-coder_app-optional"},{"kind":"code","literal":"# install and start code-server, VS Code in a browser\n\n    if [ ${data.coder_parameter.code_server.value} = true ]; then\n    echo \"🧑🏼‍💻 Downloading and installing the latest code-server IDE...\"\n    curl -fsSL https://code-server.dev/install.sh | sh\n    code-server --auth none --port 13337 \u003e/dev/null 2\u003e\u00261 \u0026\n    fi","chunkId":"tutorials/faqs#how-to-make-a-coder_app-optional"},{"kind":"code","literal":"coder_app","chunkId":"tutorials/faqs#how-to-make-a-coder_app-optional"},{"kind":"code","literal":"coder_parameter","chunkId":"tutorials/faqs#how-to-make-a-coder_app-optional"},{"kind":"code","literal":"bool","chunkId":"tutorials/faqs#how-to-make-a-coder_app-optional"},{"kind":"code","literal":"startup_script","chunkId":"tutorials/faqs#how-to-make-a-coder_app-optional"},{"kind":"code","literal":"count","chunkId":"tutorials/faqs#how-to-make-a-coder_app-optional"},{"kind":"code","literal":"true","chunkId":"tutorials/faqs#how-to-make-a-coder_app-optional"},{"kind":"value","literal":"developer.hashicorp.com","chunkId":"tutorials/faqs#how-to-make-a-coder_app-optional"}]
sources: [{"chunkId":"tutorials/faqs#how-to-make-a-coder_app-optional","url":"/docs/tutorials/faqs#how-to-make-a-coder_app-optional","anchor":"how-to-make-a-coder_app-optional"}]
---

Walks through making a workspace app optional by adding a boolean Coder parameter, conditionally installing and starting the tool in the startup script, and using a Terraform count meta-argument so the app resource is created only when the parameter is true.
