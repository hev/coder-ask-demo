---
id: "admin/infrastructure/scale-utility#autoscaling"
title: "Scaling Utilities"
heading: "Autoscaling"
group: "Administration"
order: 118
url: "/docs/admin/infrastructure/scale-utility#autoscaling"
anchor: "autoscaling"
terms: ["autoscaling","advises","against","number","control","plane","replicas","because","serves","long","lived","connections","ides","terminals","tunnels","drop","replica","removed","interrupting","users","recommends","running","enough","peak","load","scheduling","scale","downs","upgrades","outside","working","hours","protecting","pods","cluster","autoscaler","eviction","kubernetes","safe","evict"]
hash: "7bf29cf7576a84425e512a9c1cbae6778a25a2d66f0b778923b2b10584e8a0c4"
mode: "agent-primary"
facts: [{"kind":"code","literal":"cluster-autoscaler.kubernetes.io/safe-to-evict: \"false\"","chunkId":"admin/infrastructure/scale-utility#autoscaling"},{"kind":"value","literal":"i.e","chunkId":"admin/infrastructure/scale-utility#autoscaling"},{"kind":"value","literal":"kubernetes.io","chunkId":"admin/infrastructure/scale-utility#autoscaling"}]
sources: [{"chunkId":"admin/infrastructure/scale-utility#autoscaling","url":"/docs/admin/infrastructure/scale-utility#autoscaling","anchor":"autoscaling"}]
---

Advises against autoscaling the number of control-plane replicas because the control plane serves long-lived connections (IDEs, terminals, tunnels) that drop when a replica is removed, interrupting users. Recommends running enough replicas for peak load, scheduling scale-downs and upgrades outside working hours, and protecting control-plane pods from cluster-autoscaler eviction.
