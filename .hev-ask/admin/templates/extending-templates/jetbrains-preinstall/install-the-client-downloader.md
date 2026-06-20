---
id: "admin/templates/extending-templates/jetbrains-preinstall#install-the-client-downloader"
title: "Pre-install JetBrains IDEs"
heading: "Install the Client Downloader"
group: "Administration"
order: 453
url: "/docs/admin/templates/extending-templates/jetbrains-preinstall#install-the-client-downloader"
anchor: "install-the-client-downloader"
terms: ["install","client","downloader","shows","installing","jetbrains","binary","prerequisite","fetching","backends","wget","clients","linux","https","data","services","products","download","code","platform","xzvf","x8664","linuxx86"]
hash: "fc1aa3c952c719b2bc33be85e6773445e8c55261d52d89649f8ed4cb05f42bf3"
mode: "agent-primary"
facts: [{"kind":"code","literal":"wget -O jetbrains-clients-downloader-linux-x86_64.tar.gz \\\n  'https://data.services.jetbrains.com/products/download?code=JCD\u0026platform=linux_x86-64' \u0026\u0026 \\\ntar -xzvf jetbrains-clients-downloader-linux-x86_64.tar.gz\nrm jetbrains-clients-downloader-linux-x86_64.tar.gz","chunkId":"admin/templates/extending-templates/jetbrains-preinstall#install-the-client-downloader"}]
sources: [{"chunkId":"admin/templates/extending-templates/jetbrains-preinstall#install-the-client-downloader","url":"/docs/admin/templates/extending-templates/jetbrains-preinstall#install-the-client-downloader","anchor":"install-the-client-downloader"}]
---

Shows installing the JetBrains Client Downloader binary as a prerequisite for fetching backends.
