---
id: "admin/templates/extending-templates/web-ides#code-server"
title: "Web IDEs and Coder Apps"
heading: "code-server"
group: "Administration"
order: 510
url: "/docs/admin/templates/extending-templates/web-ides#code-server"
anchor: "code-server"
terms: ["code","server","explains","coder","supported","browser","installable","agent","startup","script","baked","snapshot","container","image","dockerfile","example","plus","corresponding","resource","displays","workspace","page","edit","template","main","codercom","enterprise","base","ubuntu","install","latest","version","user","root","curl","fssl","https","extensions","extension","eamodio"]
hash: "e5a10ac2d5b2c375654519e099b4e15116524cd544a58c80fe8c603e05df8c6e"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# edit your template\ncd your-template/\nvim main.tf","chunkId":"admin/templates/extending-templates/web-ides#code-server"},{"kind":"code","literal":"FROM codercom/enterprise-base:ubuntu\n\n# install the latest version\nUSER root\nRUN curl -fsSL https://code-server.dev/install.sh | sh\nUSER coder\n\n# pre-install VS Code extensions\nRUN code-server --install-extension eamodio.gitlens\n\n# directly start code-server with the agent's startup_script (see above),\n# or use a process manager like supervisord","chunkId":"admin/templates/extending-templates/web-ides#code-server"},{"kind":"code","literal":"resource \"coder_app\" \"code-server\" {\n  agent_id     = coder_agent.main.id\n  slug         = \"code-server\"\n  display_name = \"code-server\"\n  url          = \"http://localhost:13337/?folder=/home/coder\"\n  icon         = \"/icon/code.svg\"\n  subdomain    = false\n\n  healthcheck {\n    url       = \"http://localhost:13337/healthz\"\n    interval  = 2\n    threshold = 10\n  }\n\n}","chunkId":"admin/templates/extending-templates/web-ides#code-server"},{"kind":"code","literal":"coder_app","chunkId":"admin/templates/extending-templates/web-ides#code-server"},{"kind":"value","literal":"github.com","chunkId":"admin/templates/extending-templates/web-ides#code-server"},{"kind":"value","literal":"coder.com","chunkId":"admin/templates/extending-templates/web-ides#code-server"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/templates/extending-templates/web-ides#code-server"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/templates/extending-templates/web-ides#code-server"},{"kind":"value","literal":"code-server-ide.png","chunkId":"admin/templates/extending-templates/web-ides#code-server"}]
sources: [{"chunkId":"admin/templates/extending-templates/web-ides#code-server","url":"/docs/admin/templates/extending-templates/web-ides#code-server","anchor":"code-server"}]
---

Explains code-server as Coder's supported way to run VS Code in the browser, installable via the agent startup script or baked into a VM snapshot or container image (with a Dockerfile example), plus the corresponding coder_app resource that displays it on the workspace page.
