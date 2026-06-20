---
id: "admin/infrastructure/architecture#data-layer"
title: "Architecture"
heading: "Data Layer"
group: "Administration"
order: 106
url: "/docs/admin/infrastructure/architecture#data-layer"
anchor: "data-layer"
terms: ["data","layer","describes","coder","depends","recommended","external","managed","postgresql","database","backups","cloud","specific","options","providers","source","artifacts","optional","artifact","manager","self","hosted","container","registry","regional","mirrors","speed","provisioning","coderd","provisionerd","postgres","auth","while","runs","bundled","version","recommend","running","production","deployments"]
hash: "4da622c3417750160229abb71d79a69deef1f10f4a9154d36ee6bb5b1447ef62"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coderd","chunkId":"admin/infrastructure/architecture#data-layer"},{"kind":"code","literal":"provisionerd","chunkId":"admin/infrastructure/architecture#data-layer"},{"kind":"flag","literal":"--postgres-auth","chunkId":"admin/infrastructure/architecture#data-layer"}]
sources: [{"chunkId":"admin/infrastructure/architecture#data-layer","url":"/docs/admin/infrastructure/architecture#data-layer","anchor":"data-layer"}]
---

Describes the data layer Coder depends on: a recommended external managed PostgreSQL database with backups (with cloud-specific options), Git providers for source and artifacts, an optional artifact manager, and an optional self-hosted container registry with regional mirrors to speed provisioning.
