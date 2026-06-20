---
id: "install/kubernetes#troubleshooting"
title: "Kubernetes"
heading: "Troubleshooting"
group: "Install"
order: 1037
url: "/docs/install/kubernetes#troubleshooting"
anchor: "troubleshooting"
terms: ["troubleshooting","troubleshoots","kubernetes","installs","reading","logs","addressing","workspaces","stuck","connecting","usually","require","reachable","access","pointing","loadbalancer","kubectl","pods","name","coder","view","getting","running","also","these","cloud","management","system","managed","based","workspace","ensure","externally","coderaccessurl","helm","chart","domain","should","address","templates"]
hash: "00d1b83a64589fef9d0b0b536f1d7b8bf89f64e22e4235d7f8f0b09b72d03f16"
mode: "agent-primary"
facts: [{"kind":"code","literal":"kubectl get pods","chunkId":"install/kubernetes#troubleshooting"},{"kind":"code","literal":"kubectl logs \u003cpod name\u003e","chunkId":"install/kubernetes#troubleshooting"},{"kind":"code","literal":"CODER_ACCESS_URL","chunkId":"install/kubernetes#troubleshooting"},{"kind":"code","literal":"kubectl get svc -n coder","chunkId":"install/kubernetes#troubleshooting"}]
sources: [{"chunkId":"install/kubernetes#troubleshooting","url":"/docs/install/kubernetes#troubleshooting","anchor":"troubleshooting"}]
---

Troubleshoots Kubernetes installs by reading pod logs and addressing workspaces stuck connecting, which usually require a reachable access URL pointing at the LoadBalancer.
