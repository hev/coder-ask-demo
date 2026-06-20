---
id: "admin/templates/extending-templates/web-ides#rstudio"
title: "Web IDEs and Coder Apps"
heading: "RStudio"
group: "Administration"
order: 514
url: "/docs/admin/templates/extending-templates/web-ides#rstudio"
anchor: "rstudio"
terms: ["rstudio","shows","configuring","agent","coder","subdomain","access","noting","path","based","setup","nginx","reverse","proxy","possible","carries","security","risk","added","complexity","presented","community","example","true","dangerous","allow","sharing","github","githubusercontent","port","forward","configure","coderapp","like","notice","configuration","resource","coderagent","linux","arch"]
hash: "b7ef197b6b8d111d0aa5ea4b7f8879cee42bcb5ff1cabea51f83be3b629ddbb4"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder_app","chunkId":"admin/templates/extending-templates/web-ides#rstudio"},{"kind":"code","literal":"subdomain=true","chunkId":"admin/templates/extending-templates/web-ides#rstudio"},{"kind":"flag","literal":"--dangerous-allow-path-app-sharing","chunkId":"admin/templates/extending-templates/web-ides#rstudio"},{"kind":"value","literal":"coder.com","chunkId":"admin/templates/extending-templates/web-ides#rstudio"},{"kind":"value","literal":"github.com","chunkId":"admin/templates/extending-templates/web-ides#rstudio"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/templates/extending-templates/web-ides#rstudio"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/templates/extending-templates/web-ides#rstudio"},{"kind":"value","literal":"rstudio-port-forward.png","chunkId":"admin/templates/extending-templates/web-ides#rstudio"}]
sources: [{"chunkId":"admin/templates/extending-templates/web-ides#rstudio","url":"/docs/admin/templates/extending-templates/web-ides#rstudio","anchor":"rstudio"}]
---

Shows configuring an agent and coder_app to run RStudio with subdomain access, noting that a path-based setup via an NGINX reverse proxy is possible but carries security risk and added complexity; presented as a community example.
