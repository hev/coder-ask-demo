---
id: "tutorials/faqs#can-i-use-local-or-remote-terraform-modules-in-coder-templates"
title: "FAQs"
heading: "Can I use local or remote Terraform Modules in Coder templates?"
group: "Tutorials"
order: 2617
url: "/docs/tutorials/faqs#can-i-use-local-or-remote-terraform-modules-in-coder-templates"
anchor: "can-i-use-local-or-remote-terraform-modules-in-coder-templates"
terms: ["local","remote","terraform","modules","coder","templates","explains","reference","github","repo","avoid","duplication","extend","template","symlinking","module","directory","before","bundling","template1","main","central","source","myparam","custom","resource","volume","only","template2","myparam2","instance","push","create","name","just","pass","specific","parameters","resources","ebsvolume"]
hash: "268109c38e30d2bdf0d2feb91d1763586ba94cbe233b0a1d4effd3e10d651f69"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# template1/main.tf\nmodule \"central-coder-module\" {\n  source = \"github.com/org/central-coder-module\"\n  myparam = \"custom-for-template1\"\n}\n\nresource \"ebs_volume\" \"custom_template1_only_resource\" {\n}","chunkId":"tutorials/faqs#can-i-use-local-or-remote-terraform-modules-in-coder-templates"},{"kind":"code","literal":"# template2/main.tf\nmodule \"central-coder-module\" {\n  source = \"github.com/org/central-coder-module\"\n  myparam = \"custom-for-template2\"\n  myparam2 = \"bar\"\n}\n\nresource \"aws_instance\" \"custom_template2_only_resource\" {\n}","chunkId":"tutorials/faqs#can-i-use-local-or-remote-terraform-modules-in-coder-templates"},{"kind":"code","literal":"ln -s modules template_1/modules\ntar -cvh -C ./template_1 | coder templates \u003cpush|create\u003e -d - \u003cname\u003e","chunkId":"tutorials/faqs#can-i-use-local-or-remote-terraform-modules-in-coder-templates"},{"kind":"code","literal":"tar","chunkId":"tutorials/faqs#can-i-use-local-or-remote-terraform-modules-in-coder-templates"},{"kind":"value","literal":"github.com","chunkId":"tutorials/faqs#can-i-use-local-or-remote-terraform-modules-in-coder-templates"}]
sources: [{"chunkId":"tutorials/faqs#can-i-use-local-or-remote-terraform-modules-in-coder-templates","url":"/docs/tutorials/faqs#can-i-use-local-or-remote-terraform-modules-in-coder-templates","anchor":"can-i-use-local-or-remote-terraform-modules-in-coder-templates"}]
---

Explains that templates can reference remote Terraform modules from a GitHub repo to avoid duplication and extend them per template, or use local modules by symlinking the module directory into the template before bundling it.
