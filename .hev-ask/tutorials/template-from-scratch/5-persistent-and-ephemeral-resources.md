---
id: "tutorials/template-from-scratch#5-persistent-and-ephemeral-resources"
title: "Write a Template from Scratch"
heading: "5. Persistent and ephemeral resources"
group: "Tutorials"
order: 2701
url: "/docs/tutorials/template-from-scratch#5-persistent-and-ephemeral-resources"
anchor: "5-persistent-and-ephemeral-resources"
terms: ["persistent","ephemeral","resources","manage","resource","lifecycle","home","directory","persists","while","container","define","docker","volume","tied","immutable","workspace","identifier","protected","accidental","deletion","deferring","handling","later","count","meta","argument","name","coder","data","protect","being","deleted","changes","attributes","ignore","developer","hashicorp","managing","template"]
hash: "cd52854b9a3b1b06db143fb93db4f71f083ad75700cbf845d354850bf18f8760"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"docker_volume\" \"home_volume\" {\n  name = \"coder-${data.coder_workspace.me.id}-home\"\n  # Protect the volume from being deleted due to changes in attributes.\n  lifecycle {\n    ignore_changes = all\n  }\n}","chunkId":"tutorials/template-from-scratch#5-persistent-and-ephemeral-resources"},{"kind":"code","literal":"docker_volume","chunkId":"tutorials/template-from-scratch#5-persistent-and-ephemeral-resources"},{"kind":"code","literal":"lifecycle","chunkId":"tutorials/template-from-scratch#5-persistent-and-ephemeral-resources"},{"kind":"code","literal":"ignore_changes = all","chunkId":"tutorials/template-from-scratch#5-persistent-and-ephemeral-resources"},{"kind":"code","literal":"data.coder_workspace.me.id","chunkId":"tutorials/template-from-scratch#5-persistent-and-ephemeral-resources"},{"kind":"value","literal":"developer.hashicorp.com","chunkId":"tutorials/template-from-scratch#5-persistent-and-ephemeral-resources"}]
sources: [{"chunkId":"tutorials/template-from-scratch#5-persistent-and-ephemeral-resources","url":"/docs/tutorials/template-from-scratch#5-persistent-and-ephemeral-resources","anchor":"5-persistent-and-ephemeral-resources"}]
---

Manage resource lifecycle so the home directory persists while the container is ephemeral: define a Docker volume tied to an immutable workspace identifier and protected from accidental deletion, deferring the ephemeral container handling to a later count meta-argument.
