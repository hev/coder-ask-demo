---
id: "admin/templates/extending-templates/resource-monitoring#example"
title: "Resource Monitoring"
heading: "Example"
group: "Administration"
order: 495
url: "/docs/admin/templates/extending-templates/resource-monitoring#example"
anchor: "example"
terms: ["example","provides","resource","monitoring","configuration","agent","memory","volume","thresholds","advising","appropriate","deployment","coder","main","arch","data","provisioner","resources","enabled","true","threshold","path","volume1","volume2","following","template","change","more","coderagent","coderprovisioner","resourcesmonitoring"]
hash: "ecb37bb8f65078b7cbd51df8b7068549986fb870d385fb6d1565e36c92309807"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"coder_agent\" \"main\" {\n  arch = data.coder_provisioner.dev.arch\n  os   = data.coder_provisioner.dev.os\n  resources_monitoring {\n    memory {\n      enabled   = true\n      threshold = 90\n    }\n    volume {\n      path      = \"/volume1\"\n      enabled   = true\n      threshold = 80\n    }\n    volume {\n      path      = \"/volume2\"\n      enabled   = true\n      threshold = 95\n    }\n  }\n}","chunkId":"admin/templates/extending-templates/resource-monitoring#example"},{"kind":"code","literal":"main.tf","chunkId":"admin/templates/extending-templates/resource-monitoring#example"},{"kind":"code","literal":"90","chunkId":"admin/templates/extending-templates/resource-monitoring#example"},{"kind":"code","literal":"80","chunkId":"admin/templates/extending-templates/resource-monitoring#example"},{"kind":"code","literal":"95","chunkId":"admin/templates/extending-templates/resource-monitoring#example"}]
sources: [{"chunkId":"admin/templates/extending-templates/resource-monitoring#example","url":"/docs/admin/templates/extending-templates/resource-monitoring#example","anchor":"example"}]
---

Provides an example resource-monitoring configuration on the agent with memory and per-volume thresholds, advising thresholds appropriate to the deployment.
