---
id: "admin/templates/extending-templates/resource-persistence#disabling-persistence"
title: "Resource Persistence"
heading: "Disabling persistence"
group: "Administration"
order: 502
url: "/docs/admin/templates/extending-templates/resource-persistence#disabling-persistence"
anchor: "disabling-persistence"
terms: ["disabling","persistence","explains","making","resource","ephemeral","assigning","workspace","data","source","start","count","attribute","provisioned","started","torn","down","stopped","coder","docker","container","created","other","config","registry","terraform","developer","hashicorp","coderworkspace","exposes","startcount","make","assign","meta","argument","example","provision","tear","dockercontainer"]
hash: "30f551d1390ca726a44c47423774c0d437e95ee637778139ee1daad6ac01a3f5"
mode: "agent-primary"
facts: [{"kind":"code","literal":"data \"coder_workspace\" \"me\" {\n}\n\nresource \"docker_container\" \"workspace\" {\n  # When `start_count` is 0, `count` is 0, so no `docker_container` is created.\n  count = data.coder_workspace.me.start_count # 0 (stopped), 1 (started)\n  # ... other config\n}","chunkId":"admin/templates/extending-templates/resource-persistence#disabling-persistence"},{"kind":"code","literal":"coder_workspace","chunkId":"admin/templates/extending-templates/resource-persistence#disabling-persistence"},{"kind":"code","literal":"start_count = [0 | 1]","chunkId":"admin/templates/extending-templates/resource-persistence#disabling-persistence"},{"kind":"code","literal":"start_count","chunkId":"admin/templates/extending-templates/resource-persistence#disabling-persistence"},{"kind":"code","literal":"count","chunkId":"admin/templates/extending-templates/resource-persistence#disabling-persistence"},{"kind":"code","literal":"docker_container","chunkId":"admin/templates/extending-templates/resource-persistence#disabling-persistence"},{"kind":"value","literal":"registry.terraform.io","chunkId":"admin/templates/extending-templates/resource-persistence#disabling-persistence"},{"kind":"value","literal":"developer.hashicorp.com","chunkId":"admin/templates/extending-templates/resource-persistence#disabling-persistence"}]
sources: [{"chunkId":"admin/templates/extending-templates/resource-persistence#disabling-persistence","url":"/docs/admin/templates/extending-templates/resource-persistence#disabling-persistence","anchor":"disabling-persistence"}]
---

Explains making a resource ephemeral by assigning the workspace data source's start-count attribute to the resource's count, so the resource is provisioned when started and torn down when stopped.
