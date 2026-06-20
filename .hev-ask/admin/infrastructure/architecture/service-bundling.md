---
id: "admin/infrastructure/architecture#service-bundling"
title: "Architecture"
heading: "Service Bundling"
group: "Administration"
order: 110
url: "/docs/admin/infrastructure/architecture#service-bundling"
anchor: "service-bundling"
terms: ["service","bundling","notes","control","plane","database","bundled","system","default","fine","production","explains","situations","such","reducing","global","latency","scaling","individual","services","justify","decomposing","while","coderd","postgres","orchestrated","independently","installation","paths","bundle","together","perfectly","deployment","there","certain","necessitate","decomposition","client","distribute","centralize"]
hash: "67203908e3b69130a082e58fcaba685e1c2d8aff427076dac0cbec6876fe8b6a"
mode: "agent-primary"
facts: []
sources: [{"chunkId":"admin/infrastructure/architecture#service-bundling","url":"/docs/admin/infrastructure/architecture#service-bundling","anchor":"service-bundling"}]
---

Notes that the control plane and database are bundled into one system service by default, which is fine for production, but explains situations such as reducing global latency or scaling individual services that justify decomposing them.
