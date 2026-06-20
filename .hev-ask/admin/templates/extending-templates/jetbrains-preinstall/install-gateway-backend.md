---
id: "admin/templates/extending-templates/jetbrains-preinstall#install-gateway-backend"
title: "Pre-install JetBrains IDEs"
heading: "Install Gateway backend"
group: "Administration"
order: 452
url: "/docs/admin/templates/extending-templates/jetbrains-preinstall#install-gateway-backend"
anchor: "install-gateway-backend"
terms: ["install","gateway","backend","shows","jetbrains","client","downloader","specific","build","workspace","mkdir","clients","linux","products","filter","product","code","number","platforms","download","backends","26053","xzvf","x8664","example","intellij","idea"]
hash: "92040c5a00a5c31428a55701f2d1e7f7378eea69e778b669b0e7867a6e9b3916"
mode: "agent-primary"
facts: [{"kind":"code","literal":"mkdir ~/JetBrains\n./jetbrains-clients-downloader-linux-x86_64-*/bin/jetbrains-clients-downloader --products-filter \u003cproduct-code\u003e --build-filter \u003cbuild-number\u003e --platforms-filter linux-x64 --download-backends ~/JetBrains","chunkId":"admin/templates/extending-templates/jetbrains-preinstall#install-gateway-backend"},{"kind":"code","literal":"./jetbrains-clients-downloader-linux-x86_64-*/bin/jetbrains-clients-downloader --products-filter IU --build-filter 243.26053.27 --platforms-filter linux-x64 --download-backends ~/JetBrains\ntar -xzvf ~/JetBrains/backends/IU/*.tar.gz -C ~/JetBrains/backends/IU\nrm -rf ~/JetBrains/backends/IU/*.tar.gz","chunkId":"admin/templates/extending-templates/jetbrains-preinstall#install-gateway-backend"},{"kind":"code","literal":"243.26053.27","chunkId":"admin/templates/extending-templates/jetbrains-preinstall#install-gateway-backend"}]
sources: [{"chunkId":"admin/templates/extending-templates/jetbrains-preinstall#install-gateway-backend","url":"/docs/admin/templates/extending-templates/jetbrains-preinstall#install-gateway-backend","anchor":"install-gateway-backend"}]
---

Shows using the JetBrains Client Downloader to install a Gateway backend for a specific IDE build into the workspace.
