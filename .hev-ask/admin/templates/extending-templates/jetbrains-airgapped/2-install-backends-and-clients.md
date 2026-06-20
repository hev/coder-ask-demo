---
id: "admin/templates/extending-templates/jetbrains-airgapped#2-install-backends-and-clients"
title: "JetBrains IDEs in Air-Gapped Deployments"
heading: "2. Install backends and clients"
group: "Administration"
order: 444
url: "/docs/admin/templates/extending-templates/jetbrains-airgapped#2-install-backends-and-clients"
anchor: "2-install-backends-and-clients"
terms: ["install","backends","clients","second","gapped","step","download","both","remote","workspace","local","machine","downloader","platform","filters","running","command","same","without","backend","flag","windows","aarch64","linux","mkdir","jetbrains","products","filter","product","code","build","number","platforms","data","services","gateway","requires","installed","host","coder"]
hash: "102379ea360a0777eb1a373d2a44f3f8dd4742206a7fdbca9cfbfa45364b0a96"
mode: "agent-primary"
facts: [{"kind":"code","literal":"windows-x64, windows-aarch64, linux-x64, linux-aarch64, osx-x64, osx-aarch64","chunkId":"admin/templates/extending-templates/jetbrains-airgapped#2-install-backends-and-clients"},{"kind":"code","literal":"mkdir ~/backends\n./jetbrains-clients-downloader-linux-x86_64-*/bin/jetbrains-clients-downloader --products-filter \u003cproduct-code\u003e --build-filter \u003cbuild-number\u003e --platforms-filter linux-x64,windows-x64,osx-x64 --download-backends ~/backends","chunkId":"admin/templates/extending-templates/jetbrains-airgapped#2-install-backends-and-clients"},{"kind":"code","literal":"mkdir ~/clients\n./jetbrains-clients-downloader-linux-x86_64-*/bin/jetbrains-clients-downloader --products-filter \u003cproduct-code\u003e --build-filter \u003cbuild-number\u003e --platforms-filter linux-x64,windows-x64,osx-x64 ~/clients","chunkId":"admin/templates/extending-templates/jetbrains-airgapped#2-install-backends-and-clients"},{"kind":"code","literal":"--platforms-filter","chunkId":"admin/templates/extending-templates/jetbrains-airgapped#2-install-backends-and-clients"},{"kind":"code","literal":"--download-backends","chunkId":"admin/templates/extending-templates/jetbrains-airgapped#2-install-backends-and-clients"},{"kind":"value","literal":"data.services.jetbrains.com","chunkId":"admin/templates/extending-templates/jetbrains-airgapped#2-install-backends-and-clients"}]
sources: [{"chunkId":"admin/templates/extending-templates/jetbrains-airgapped#2-install-backends-and-clients","url":"/docs/admin/templates/extending-templates/jetbrains-airgapped#2-install-backends-and-clients","anchor":"2-install-backends-and-clients"}]
---

Second air-gapped step: download both the IDE backends (for the remote workspace) and clients (for the local machine) using the downloader with platform filters, running one command for backends and the same command without the backend flag for clients.
