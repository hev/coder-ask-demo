---
id: "admin/templates/extending-templates/web-ides#jupyterlab"
title: "Web IDEs and Coder Apps"
heading: "JupyterLab"
group: "Administration"
order: 513
url: "/docs/admin/templates/extending-templates/web-ides#jupyterlab"
anchor: "jupyterlab"
terms: ["jupyterlab","shows","configuring","agent","coder","subdomain","access","jupyter","registry","module","notes","running","path","instead","carries","security","risk","more","complex","template","code","source","modules","version","main","true","dangerous","allow","sharing","githubusercontent","configure","coderapp","like","notice","configuration","data","coderworkspace","resource","coderagent","linux"]
hash: "274c9e72304a7015b8b0a309135705f9298efaade52e0db47d835e934799fbdf"
mode: "agent-primary"
facts: [{"kind":"code","literal":"module \"jupyter\" {\n  source   = \"registry.coder.com/modules/jupyter-lab/coder\"\n  version  = \"1.0.0\"\n  agent_id = coder_agent.main.id\n}","chunkId":"admin/templates/extending-templates/web-ides#jupyterlab"},{"kind":"code","literal":"coder_app","chunkId":"admin/templates/extending-templates/web-ides#jupyterlab"},{"kind":"code","literal":"subdomain=true","chunkId":"admin/templates/extending-templates/web-ides#jupyterlab"},{"kind":"flag","literal":"--dangerous-allow-path-app-sharing","chunkId":"admin/templates/extending-templates/web-ides#jupyterlab"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/templates/extending-templates/web-ides#jupyterlab"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/templates/extending-templates/web-ides#jupyterlab"},{"kind":"value","literal":"jupyter.png","chunkId":"admin/templates/extending-templates/web-ides#jupyterlab"}]
sources: [{"chunkId":"admin/templates/extending-templates/web-ides#jupyterlab","url":"/docs/admin/templates/extending-templates/web-ides#jupyterlab","anchor":"jupyterlab"}]
---

Shows configuring an agent and coder_app to run JupyterLab with subdomain access (or via the jupyter-lab registry module), and notes that running on a path instead of a subdomain carries security risk and more complex template code.
