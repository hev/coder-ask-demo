---
id: "admin/networking/high-availability#kubernetes"
title: "High Availability"
heading: "Kubernetes"
group: "Administration"
order: 287
url: "/docs/admin/networking/high-availability#kubernetes"
anchor: "kubernetes"
terms: ["kubernetes","describes","enabling","increasing","replica","count","helm","values","injecting","relay","environment","variable","pods","installs","name","valuefrom","fieldref","fieldpath","status","podip","coder","derp","server","value","http","replicacount","yaml","installed","chart","just","increase","some","other","means","insert","like","coderderpserverrelayurl","number"]
hash: "2bc8b5a802056586d477d4d21ff5e8f0b51a571e31bd63c8eabee4a44c450995"
mode: "agent-primary"
facts: [{"kind":"code","literal":"env:\n  - name: POD_IP\n    valueFrom:\n      fieldRef:\n        fieldPath: status.podIP\n  - name: CODER_DERP_SERVER_RELAY_URL\n    value: http://$(POD_IP)","chunkId":"admin/networking/high-availability#kubernetes"},{"kind":"code","literal":"coder.replicaCount","chunkId":"admin/networking/high-availability#kubernetes"},{"kind":"code","literal":"values.yaml","chunkId":"admin/networking/high-availability#kubernetes"}]
sources: [{"chunkId":"admin/networking/high-availability#kubernetes","url":"/docs/admin/networking/high-availability#kubernetes","anchor":"kubernetes"}]
---

Describes enabling HA on Kubernetes by increasing the replica count in the Helm values, or by injecting the relay URL via the pod IP environment variable and increasing pods for non-Helm installs.
