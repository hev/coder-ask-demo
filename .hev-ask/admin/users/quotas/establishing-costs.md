---
id: "admin/users/quotas#establishing-costs"
title: "Quotas"
heading: "Establishing Costs"
group: "Administration"
order: 653
url: "/docs/admin/users/quotas#establishing-costs"
anchor: "establishing-costs"
terms: ["establishing","costs","describes","templates","declare","cost","through","daily","attribute","resource","metadata","offline","workspace","consume","less","quota","running","separating","persistent","storage","ephemeral","compute","lets","stopped","workspaces","incentivizes","users","shut","down","unused","docker","container","coder","volume","registry","terraform","describe","their","dailycost","resourcemetadata"]
hash: "a1ec23cd004145d5a84ec424f1ff57506091b0df1c80868f125c4bf4e946fdd0"
mode: "agent-primary"
facts: [{"kind":"code","literal":"daily_cost","chunkId":"admin/users/quotas#establishing-costs"},{"kind":"code","literal":"resource_metadata","chunkId":"admin/users/quotas#establishing-costs"},{"kind":"code","literal":"docker_container","chunkId":"admin/users/quotas#establishing-costs"},{"kind":"code","literal":"coder_metadata","chunkId":"admin/users/quotas#establishing-costs"},{"kind":"code","literal":"docker_volume","chunkId":"admin/users/quotas#establishing-costs"},{"kind":"value","literal":"registry.terraform.io","chunkId":"admin/users/quotas#establishing-costs"}]
sources: [{"chunkId":"admin/users/quotas#establishing-costs","url":"/docs/admin/users/quotas#establishing-costs","anchor":"establishing-costs"}]
---

Describes how templates declare cost through a daily-cost attribute on resource metadata, so an offline workspace can consume less quota than a running one. Separating persistent storage from ephemeral compute lets stopped workspaces cost less, which incentivizes users to shut down unused workspaces.
