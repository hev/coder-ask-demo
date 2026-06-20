---
id: "install/upgrade-best-practices#pre-upgrade-strategy-for-kubernetes-ha-deployments"
title: "Upgrading Best Practices"
heading: "Pre-upgrade strategy for Kubernetes HA deployments"
group: "Install"
order: 1103
url: "/docs/install/upgrade-best-practices#pre-upgrade-strategy-for-kubernetes-ha-deployments"
anchor: "pre-upgrade-strategy-for-kubernetes-ha-deployments"
terms: ["upgrade","strategy","kubernetes","deployments","recommends","scaling","deployment","down","before","upgrading","high","availability","replicas","hold","database","locks","choosing","between","zero","clean","cutover","minimize","downtime","back","after","healthy","kubectl","scale","coder","helm","standard","rolling","updates","fail","exclusive","required","because","keep","connections","open"]
hash: "45c96471c31437732343f6f15fb6d7d025131f69151c6af5b4d0c44ba840017d"
mode: "agent-primary"
facts: [{"kind":"code","literal":"kubectl scale deployment coder --replicas=0","chunkId":"install/upgrade-best-practices#pre-upgrade-strategy-for-kubernetes-ha-deployments"},{"kind":"code","literal":"kubectl scale deployment coder --replicas=1","chunkId":"install/upgrade-best-practices#pre-upgrade-strategy-for-kubernetes-ha-deployments"},{"kind":"code","literal":"helm upgrade","chunkId":"install/upgrade-best-practices#pre-upgrade-strategy-for-kubernetes-ha-deployments"}]
sources: [{"chunkId":"install/upgrade-best-practices#pre-upgrade-strategy-for-kubernetes-ha-deployments","url":"/docs/install/upgrade-best-practices#pre-upgrade-strategy-for-kubernetes-ha-deployments","anchor":"pre-upgrade-strategy-for-kubernetes-ha-deployments"}]
---

Recommends scaling the deployment down before upgrading high-availability deployments so old replicas do not hold database locks, choosing between scaling to zero for a clean cutover or to one to minimize downtime, then scaling back after the upgrade is healthy.
