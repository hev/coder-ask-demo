---
id: "admin/templates/extending-templates/resource-metadata#hiding-resources-in-the-dashboard"
title: "Resource Metadata"
heading: "Hiding resources in the dashboard"
group: "Administration"
order: 491
url: "/docs/admin/templates/extending-templates/resource-metadata#hiding-resources-in-the-dashboard"
anchor: "hiding-resources-in-the-dashboard"
terms: ["hiding","resources","dashboard","explains","hide","attribute","keep","need","surfacing","keeping","workspace","view","clean","resource","coder","metadata","serviceaccount","count","data","start","kubernetes","service","account","user","true","item","name","value","deployment","some","exposed","helps","developers","codermetadata","hideserviceaccount","coderworkspace","startcount","resourceid","kubernetesserviceaccount","userdata"]
hash: "6be2c53174e03bdf53edab2a9115f8d2eb53f315ba3504c101ce25fecbd2e97f"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"coder_metadata\" \"hide_serviceaccount\" {\n  count = data.coder_workspace.me.start_count\n  resource_id = kubernetes_service_account.user_data.id\n  hide = true\n  item {\n    key = \"name\"\n    value = kubernetes_deployment.coder[0].metadata[0].name\n  }\n}","chunkId":"admin/templates/extending-templates/resource-metadata#hiding-resources-in-the-dashboard"},{"kind":"code","literal":"hide","chunkId":"admin/templates/extending-templates/resource-metadata#hiding-resources-in-the-dashboard"}]
sources: [{"chunkId":"admin/templates/extending-templates/resource-metadata#hiding-resources-in-the-dashboard","url":"/docs/admin/templates/extending-templates/resource-metadata#hiding-resources-in-the-dashboard","anchor":"hiding-resources-in-the-dashboard"}]
---

Explains using the hide attribute to keep resources that don't need surfacing out of the dashboard, keeping the workspace view clean.
