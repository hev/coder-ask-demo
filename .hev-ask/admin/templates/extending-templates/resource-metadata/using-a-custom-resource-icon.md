---
id: "admin/templates/extending-templates/resource-metadata#using-a-custom-resource-icon"
title: "Resource Metadata"
heading: "Using a custom resource icon"
group: "Administration"
order: 493
url: "/docs/admin/templates/extending-templates/resource-metadata#using-a-custom-resource-icon"
anchor: "using-a-custom-resource-icon"
terms: ["custom","resource","icon","explains","setting","metadata","attribute","valid","path","lists","some","built","icons","available","reuse","coder","count","data","workspace","start","kubernetes","service","account","user","database","item","name","value","deployment","folder","memory","image","widgets","must","codermetadata","resourcewithicon","coderworkspace","startcount","resourceid","kubernetesserviceaccount"]
hash: "8ac50d162f7cb0e6b81623be38e9bc2e9b649b347fa39aea0c16a90c197b4de8"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"coder_metadata\" \"resource_with_icon\" {\n  count = data.coder_workspace.me.start_count\n  resource_id = kubernetes_service_account.user_data.id\n  icon = \"/icon/database.svg\"\n  item {\n    key = \"name\"\n    value = kubernetes_deployment.coder[0].metadata[0].name\n  }\n}","chunkId":"admin/templates/extending-templates/resource-metadata#using-a-custom-resource-icon"},{"kind":"code","literal":"icon","chunkId":"admin/templates/extending-templates/resource-metadata#using-a-custom-resource-icon"},{"kind":"code","literal":"/icon/folder.svg","chunkId":"admin/templates/extending-templates/resource-metadata#using-a-custom-resource-icon"},{"kind":"code","literal":"/icon/memory.svg","chunkId":"admin/templates/extending-templates/resource-metadata#using-a-custom-resource-icon"},{"kind":"code","literal":"/icon/image.svg","chunkId":"admin/templates/extending-templates/resource-metadata#using-a-custom-resource-icon"},{"kind":"code","literal":"/icon/widgets.svg","chunkId":"admin/templates/extending-templates/resource-metadata#using-a-custom-resource-icon"},{"kind":"code","literal":"/icon/database.svg","chunkId":"admin/templates/extending-templates/resource-metadata#using-a-custom-resource-icon"}]
sources: [{"chunkId":"admin/templates/extending-templates/resource-metadata#using-a-custom-resource-icon","url":"/docs/admin/templates/extending-templates/resource-metadata#using-a-custom-resource-icon","anchor":"using-a-custom-resource-icon"}]
---

Explains setting a custom icon for resource metadata via the icon attribute (a valid path or URL) and lists some built-in icons available for reuse.
