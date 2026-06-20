---
id: "admin/templates/extending-templates/process-logging#requirements"
title: "Process Logging"
heading: "Requirements"
group: "Administration"
order: 479
url: "/docs/admin/templates/extending-templates/process-logging#requirements"
anchor: "requirements"
terms: ["requirements","lists","host","linux","kernel","above","minimum","version","debug","info","enabled","commands","verify","kubernetes","template","incompatibility","sysbox","runc","runtime","though","envbox","supported","workspaces","fail","start","security","reasons","unmet","uname","proc","config","gunzip","grep","boot","machine","must","running","configdebuginfobtf","check","validate"]
hash: "360a24db63dfec2127a1772fc6dc2e7a0bf0ec38008d322a9dca68ba47dcb3b2"
mode: "agent-primary"
facts: [{"kind":"code","literal":"uname -r","chunkId":"admin/templates/extending-templates/process-logging#requirements"},{"kind":"code","literal":"cat /proc/config.gz | gunzip | grep CONFIG_DEBUG_INFO_BTF","chunkId":"admin/templates/extending-templates/process-logging#requirements"},{"kind":"code","literal":"cat \"/boot/config-$(uname -r)\" | grep CONFIG_DEBUG_INFO_BTF","chunkId":"admin/templates/extending-templates/process-logging#requirements"},{"kind":"code","literal":"CONFIG_DEBUG_INFO_BTF=y","chunkId":"admin/templates/extending-templates/process-logging#requirements"},{"kind":"code","literal":"sysbox-runc","chunkId":"admin/templates/extending-templates/process-logging#requirements"},{"kind":"code","literal":"envbox","chunkId":"admin/templates/extending-templates/process-logging#requirements"},{"kind":"value","literal":"5.8","chunkId":"admin/templates/extending-templates/process-logging#requirements"}]
sources: [{"chunkId":"admin/templates/extending-templates/process-logging#requirements","url":"/docs/admin/templates/extending-templates/process-logging#requirements","anchor":"requirements"}]
---

Lists requirements: a host Linux kernel at or above a minimum version with BTF debug info enabled (with commands to verify), a Kubernetes template, and incompatibility with the sysbox-runc runtime (though envbox is supported); workspaces fail to start for security reasons if requirements are unmet.
