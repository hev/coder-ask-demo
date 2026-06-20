---
id: "admin/templates/extending-templates/resource-ordering#inherit-order-from-file"
title: "Resource Ordering"
heading: "Inherit order from file"
group: "Administration"
order: 498
url: "/docs/admin/templates/extending-templates/resource-ordering#inherit-order-from-file"
anchor: "inherit-order-from-file"
terms: ["inherit","order","file","explains","parameter","options","metadata","items","their","display","appear","terraform","keeping","configuration","presentation","consistent","resource","coder","attached","volumes","docker","image","main","presented","following","item","disk","value","parameters","maintain","same","structure","simplifies","management","ensures","consistency","between","files","data","coderparameter"]
hash: "0c359b1df4b2430efd0b6fb06901e79f49c978c44d55eaf84648c083a24a9b0b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"coder_metadata\" \"attached_volumes\" {\n  resource_id = docker_image.main.id\n\n  // Items will be presented in the UI in the following order.\n  item {\n    key   = \"disk-a\"\n    value = \"60 GiB\"\n  }\n  item {\n    key   = \"disk-b\"\n    value = \"128 GiB\"\n  }\n}","chunkId":"admin/templates/extending-templates/resource-ordering#inherit-order-from-file"}]
sources: [{"chunkId":"admin/templates/extending-templates/resource-ordering#inherit-order-from-file","url":"/docs/admin/templates/extending-templates/resource-ordering#inherit-order-from-file","anchor":"inherit-order-from-file"}]
---

Explains that parameter options and metadata items inherit their display order from the order they appear in the Terraform file, keeping configuration and UI presentation consistent.
