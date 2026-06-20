---
id: "admin/templates/extending-templates/environment-variables#agent-env-override"
title: "Environment Variables"
heading: "Agent env override"
group: "Administration"
order: 432
url: "/docs/admin/templates/extending-templates/environment-variables#agent-env-override"
anchor: "agent-env-override"
terms: ["agent","override","explains","block","coder","resource","always","takes","final","precedence","resources","applied","after","values","merged","variable","wins","regardless","merge","strategy","error","only","triggers","between","linux","arch","amd64","path","local","value","ignored","because","sets","directly","extra","name","home","append","registry","terraform"]
hash: "4f8ddec2c134192881a803de822d75e697401e7e230c2a469b9fda846aeac9ad"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"coder_agent\" \"dev\" {\n  os   = \"linux\"\n  arch = \"amd64\"\n  env = {\n    PATH = \"/usr/local/bin:/usr/bin:/bin\"\n  }\n}\n\n# This value is ignored because coder_agent.dev.env sets PATH directly.\nresource \"coder_env\" \"extra_path\" {\n  agent_id       = coder_agent.dev.id\n  name           = \"PATH\"\n  value          = \"/home/coder/bin\"\n  merge_strategy = \"append\"\n}","chunkId":"admin/templates/extending-templates/environment-variables#agent-env-override"},{"kind":"code","literal":"env","chunkId":"admin/templates/extending-templates/environment-variables#agent-env-override"},{"kind":"code","literal":"coder_agent","chunkId":"admin/templates/extending-templates/environment-variables#agent-env-override"},{"kind":"code","literal":"coder_env","chunkId":"admin/templates/extending-templates/environment-variables#agent-env-override"},{"kind":"code","literal":"merge_strategy","chunkId":"admin/templates/extending-templates/environment-variables#agent-env-override"},{"kind":"code","literal":"merge_strategy = \"error\"","chunkId":"admin/templates/extending-templates/environment-variables#agent-env-override"},{"kind":"value","literal":"registry.terraform.io","chunkId":"admin/templates/extending-templates/environment-variables#agent-env-override"}]
sources: [{"chunkId":"admin/templates/extending-templates/environment-variables#agent-env-override","url":"/docs/admin/templates/extending-templates/environment-variables#agent-env-override","anchor":"agent-env-override"}]
---

Explains that an env block on the coder_agent resource always takes final precedence over any coder_env resources, applied after coder_env values are merged, so an agent-set variable wins regardless of merge strategy and the error strategy only triggers between two coder_env resources.
