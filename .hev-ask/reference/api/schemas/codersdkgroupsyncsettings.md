---
id: "reference/api/schemas#codersdkgroupsyncsettings"
title: "Schemas"
heading: "codersdk.GroupSyncSettings"
group: "Reference"
order: 1561
url: "/docs/reference/api/schemas#codersdkgroupsyncsettings"
anchor: "codersdkgroupsyncsettings"
terms: ["codersdk","groupsyncsettings","settings","object","describing","group","sync","configuration","coder","public","auto","create","missing","groups","true","field","string","legacy","name","mapping","property1","property2","regex","filter","property","regexp","autocreatemissinggroups","legacygroupnamemapping","regexfilter","properties","type","required","restrictions","description","boolean","false","controls","whether","returned","oidc"]
hash: "f7d3267524a43c67939ce8610b02ff5b271938f314801a18ff15e56df4044cd4"
mode: "source-primary"
facts: [{"kind":"code","literal":"{\n  \"auto_create_missing_groups\": true,\n  \"field\": \"string\",\n  \"legacy_group_name_mapping\": {\n    \"property1\": \"string\",\n    \"property2\": \"string\"\n  },\n  \"mapping\": {\n    \"property1\": [\n      \"string\"\n    ],\n    \"property2\": [\n      \"string\"\n    ]\n  },\n  \"regex_filter\": {}\n}","chunkId":"reference/api/schemas#codersdkgroupsyncsettings"},{"kind":"code","literal":"auto_create_missing_groups","chunkId":"reference/api/schemas#codersdkgroupsyncsettings"},{"kind":"code","literal":"field","chunkId":"reference/api/schemas#codersdkgroupsyncsettings"},{"kind":"code","literal":"legacy_group_name_mapping","chunkId":"reference/api/schemas#codersdkgroupsyncsettings"},{"kind":"code","literal":"[any property]","chunkId":"reference/api/schemas#codersdkgroupsyncsettings"},{"kind":"code","literal":"mapping","chunkId":"reference/api/schemas#codersdkgroupsyncsettings"},{"kind":"code","literal":"regex_filter","chunkId":"reference/api/schemas#codersdkgroupsyncsettings"},{"kind":"value","literal":"codersdk.GroupSyncSettings","chunkId":"reference/api/schemas#codersdkgroupsyncsettings"},{"kind":"value","literal":"regexp.Regexp","chunkId":"reference/api/schemas#codersdkgroupsyncsettings"}]
sources: [{"chunkId":"reference/api/schemas#codersdkgroupsyncsettings","url":"/docs/reference/api/schemas#codersdkgroupsyncsettings","anchor":"codersdkgroupsyncsettings"}]
---

Settings object describing group sync configuration in the Coder SDK / public API.
