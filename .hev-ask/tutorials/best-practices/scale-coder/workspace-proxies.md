---
id: "tutorials/best-practices/scale-coder#workspace-proxies"
title: "Scaling best practices"
heading: "Workspace proxies"
group: "Administration"
order: 2586
url: "/docs/tutorials/best-practices/scale-coder#workspace-proxies"
anchor: "workspace-proxies"
terms: ["workspace","proxies","deploy","proxy","group","geographic","cluster","near","optimal","paths","size","based","proxied","traffic","monitoring","memory","network","avoid","autoscaling","because","long","lived","connections","like","websockets","would","disrupted","http","users","workspaces","coder","apps","defined","templates","ports","opened","default","also","include","derp"]
hash: "18bcfac0b6b4af9d2ec624274eaf9cfe00a5b971eeb9578833f2632ad2793c07"
mode: "agent-primary"
facts: []
sources: [{"chunkId":"tutorials/best-practices/scale-coder#workspace-proxies","url":"/docs/tutorials/best-practices/scale-coder#workspace-proxies","anchor":"workspace-proxies"}]
---

Deploy a workspace-proxy group per geographic cluster for near-optimal paths, size them based on proxied traffic by monitoring CPU/memory/network, and avoid autoscaling because long-lived connections like websockets would be disrupted.
