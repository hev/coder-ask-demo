---
id: "install/kubernetes#upgrading-coder-via-helm"
title: "Kubernetes"
heading: "Upgrading Coder via Helm"
group: "Install"
order: 1038
url: "/docs/install/kubernetes#upgrading-coder-via-helm"
anchor: "upgrading-coder-via-helm"
terms: ["upgrading","coder","helm","explains","changing","values","updating","repo","running","upgrade","against","file","update","namespace","yaml","future","change","following","command"]
hash: "3c834898fdee21ed038ee9ef975322d3e65beca22517b2421fb1c201b4ed91b7"
mode: "agent-primary"
facts: [{"kind":"code","literal":"helm repo update\nhelm upgrade coder coder-v2/coder \\\n  --namespace coder \\\n  -f values.yaml","chunkId":"install/kubernetes#upgrading-coder-via-helm"}]
sources: [{"chunkId":"install/kubernetes#upgrading-coder-via-helm","url":"/docs/install/kubernetes#upgrading-coder-via-helm","anchor":"upgrading-coder-via-helm"}]
---

Explains upgrading Coder or changing values by updating the repo and running a Helm upgrade against the values file.
