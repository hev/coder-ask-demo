---
id: "admin/templates/extending-templates/jetbrains-airgapped#4-add-client-files"
title: "JetBrains IDEs in Air-Gapped Deployments"
heading: "4. Add Client Files"
group: "Administration"
order: 446
url: "/docs/admin/templates/extending-templates/jetbrains-airgapped#4-add-client-files"
anchor: "4-add-client-files"
terms: ["client","files","fourth","gapped","step","configuration","local","machine","point","jetbrains","gateway","server","hosted","products","clients","urls","file","locations","differing","operating","system","user","specific","settings","users","username","library","application","support","remotedev","wide","home","config","hkey","current","registry","software","githubusercontent","offline","windows"]
hash: "af92ec7c35d195a5ff99dbd8e65f81d6b87b6a3f3a64a9c6418121a4c3869f2b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# User-specific settings\n/Users/UserName/Library/Application Support/JetBrains/RemoteDev\n# System-wide settings\n/Library/Application Support/JetBrains/RemoteDev/","chunkId":"admin/templates/extending-templates/jetbrains-airgapped#4-add-client-files"},{"kind":"code","literal":"# User-specific settings\n$HOME/.config/JetBrains/RemoteDev\n# System-wide settings\n/etc/xdg/JetBrains/RemoteDev/","chunkId":"admin/templates/extending-templates/jetbrains-airgapped#4-add-client-files"},{"kind":"code","literal":"# User-specific settings\nHKEY_CURRENT_USER registry\n# System-wide settings\nHKEY_LOCAL_MACHINE registry","chunkId":"admin/templates/extending-templates/jetbrains-airgapped#4-add-client-files"},{"kind":"code","literal":"SOFTWARE\\JetBrains\\RemoteDev","chunkId":"admin/templates/extending-templates/jetbrains-airgapped#4-add-client-files"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/templates/extending-templates/jetbrains-airgapped#4-add-client-files"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/templates/extending-templates/jetbrains-airgapped#4-add-client-files"},{"kind":"value","literal":"jetbrains-offline-windows.png","chunkId":"admin/templates/extending-templates/jetbrains-airgapped#4-add-client-files"}]
sources: [{"chunkId":"admin/templates/extending-templates/jetbrains-airgapped#4-add-client-files","url":"/docs/admin/templates/extending-templates/jetbrains-airgapped#4-add-client-files","anchor":"4-add-client-files"}]
---

Fourth air-gapped step: add configuration files on the local machine that point JetBrains Gateway to the server-hosted products, clients, JRE, and PGP key URLs, with file locations differing by operating system.
