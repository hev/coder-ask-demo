---
id: "admin/templates/extending-templates/jetbrains-airgapped#1-deploy-the-server-and-install-the-client-downloader"
title: "JetBrains IDEs in Air-Gapped Deployments"
heading: "1. Deploy the server and install the Client Downloader"
group: "Administration"
order: 443
url: "/docs/admin/templates/extending-templates/jetbrains-airgapped#1-deploy-the-server-and-install-the-client-downloader"
anchor: "1-deploy-the-server-and-install-the-client-downloader"
terms: ["deploy","server","install","client","downloader","first","gapped","step","jetbrains","binary","linux","based","wget","clients","https","data","services","products","download","code","platform","xzvf","note","must","distribution","x8664","linuxx86"]
hash: "e1eb263bdb3dd2e3cc4524c99bc07e3e89e3ac64fade289b3a82023854c1dd6b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"wget -O jetbrains-clients-downloader-linux-x86_64.tar.gz \\\n  'https://data.services.jetbrains.com/products/download?code=JCD\u0026platform=linux_x86-64' \u0026\u0026 \\\ntar -xzvf jetbrains-clients-downloader-linux-x86_64.tar.gz","chunkId":"admin/templates/extending-templates/jetbrains-airgapped#1-deploy-the-server-and-install-the-client-downloader"}]
sources: [{"chunkId":"admin/templates/extending-templates/jetbrains-airgapped#1-deploy-the-server-and-install-the-client-downloader","url":"/docs/admin/templates/extending-templates/jetbrains-airgapped#1-deploy-the-server-and-install-the-client-downloader","anchor":"1-deploy-the-server-and-install-the-client-downloader"}]
---

First air-gapped step: install the JetBrains Client Downloader binary on a Linux-based server.
