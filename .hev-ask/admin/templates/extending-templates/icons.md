---
id: "admin/templates/extending-templates/icons"
title: "Icons"
heading: null
group: "Administration"
order: 439
url: "/docs/admin/templates/extending-templates/icons"
anchor: null
terms: ["explains","coder","uses","icons","throughout","terraform","apps","parameters","options","scripts","metadata","specified","bundled","icon","hosted","image","external","auth","providers","support","links","environment","variables","data","parameter","option","emojis","1f3f3","fe0f","200d","26a7","github","google","script","registry","customize","template","built","several","places"]
hash: "3f003d4dd99bb61d2f35920ca53bbc101d3a88de82dbfc197bb8a23e0a1fad2c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"data \"coder_parameter\" \"my_parameter\" {\n    icon = \"/icon/coder.svg\"\n\n    option {\n      icon = \"/emojis/1f3f3-fe0f-200d-26a7-fe0f.png\"\n    }\n  }","chunkId":"admin/templates/extending-templates/icons"},{"kind":"code","literal":"CODER_EXTERNAL_AUTH_0_ICON=/icon/github.svg\n    CODER_EXTERNAL_AUTH_1_ICON=/icon/google.svg","chunkId":"admin/templates/extending-templates/icons"},{"kind":"code","literal":"coder_app","chunkId":"admin/templates/extending-templates/icons"},{"kind":"code","literal":"coder_parameter","chunkId":"admin/templates/extending-templates/icons"},{"kind":"code","literal":"option","chunkId":"admin/templates/extending-templates/icons"},{"kind":"code","literal":"coder_script","chunkId":"admin/templates/extending-templates/icons"},{"kind":"code","literal":"coder_metadata","chunkId":"admin/templates/extending-templates/icons"},{"kind":"code","literal":"icon","chunkId":"admin/templates/extending-templates/icons"},{"kind":"code","literal":"CODER_EXTERNAL_AUTH_X_ICON","chunkId":"admin/templates/extending-templates/icons"},{"kind":"code","literal":"CODER_SUPPORT_LINKS","chunkId":"admin/templates/extending-templates/icons"},{"kind":"value","literal":"icon-1","chunkId":"admin/templates/extending-templates/icons"},{"kind":"value","literal":"registry.terraform.io","chunkId":"admin/templates/extending-templates/icons"}]
sources: [{"chunkId":"admin/templates/extending-templates/icons","url":"/docs/admin/templates/extending-templates/icons","anchor":null}]
---

Explains that Coder uses icons throughout the app and in Terraform (apps, parameters and options, scripts, metadata), specified by URL to a bundled icon or a CDN-hosted image, and how to set icons for external auth providers and support links via environment variables.
