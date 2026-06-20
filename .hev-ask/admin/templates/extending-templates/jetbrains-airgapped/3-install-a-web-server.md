---
id: "admin/templates/extending-templates/jetbrains-airgapped#3-install-a-web-server"
title: "JetBrains IDEs in Air-Gapped Deployments"
heading: "3. Install a web server"
group: "Administration"
order: 445
url: "/docs/admin/templates/extending-templates/jetbrains-airgapped#3-install-a-web-server"
anchor: "3-install-a-web-server"
terms: ["install","server","third","gapped","step","example","uses","nginx","serve","backend","client","files","entry","pointing","supported","configured","proof","concept","listen","default","root","html","index","debian","name","location","home","ubuntu","need","order","requests","installed","setup","fqdn","routed","below","defaultserver","servername","configure","point"]
hash: "cc5b3ac0dbb07f922855f05b3d70917cf938261be69cb83c87715ebc41edf20b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"server {\n        listen 80 default_server;\n        listen [::]:80 default_server;\n\n        root /var/www/html;\n\n        index index.html index.htm index.nginx-debian.html;\n\n        server_name _;\n\n        location / {\n                root /home/ubuntu;\n        }\n}","chunkId":"admin/templates/extending-templates/jetbrains-airgapped#3-install-a-web-server"},{"kind":"code","literal":"nginx","chunkId":"admin/templates/extending-templates/jetbrains-airgapped#3-install-a-web-server"}]
sources: [{"chunkId":"admin/templates/extending-templates/jetbrains-airgapped#3-install-a-web-server","url":"/docs/admin/templates/extending-templates/jetbrains-airgapped#3-install-a-web-server","anchor":"3-install-a-web-server"}]
---

Third air-gapped step: run a web server (the example uses nginx) to serve the backend and client files, with a DNS entry pointing to the server; TLS is supported but was not configured in the proof-of-concept.
