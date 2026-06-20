---
id: "install/kubernetes#4-install-coder-with-helm"
title: "Kubernetes"
heading: "4. Install Coder with Helm"
group: "Install"
order: 1030
url: "/docs/install/kubernetes#4-install-coder-with-helm"
anchor: "4-install-coder-with-helm"
terms: ["install","coder","helm","walks","through","installing","adding","chart","repo","writing","values","file","wires","database","secret","settings","choosing","between","mainline","stable","versions","either","registry","watching","pods","come","https","namespace","yaml","version","ghcr","kubectl","running","github","create","configuration","like","deployment","example","specify"]
hash: "a5d56e75d0b15566aa4b3d753372a200e7b4862aecc4db4edd52e285bc02aef2"
mode: "agent-primary"
facts: [{"kind":"code","literal":"helm repo add coder-v2 https://helm.coder.com/v2","chunkId":"install/kubernetes#4-install-coder-with-helm"},{"kind":"code","literal":"helm install coder coder-v2/coder \\\n        --namespace coder \\\n        --values values.yaml \\\n        --version 2.34.0","chunkId":"install/kubernetes#4-install-coder-with-helm"},{"kind":"code","literal":"helm install coder oci://ghcr.io/coder/chart/coder \\\n        --namespace coder \\\n        --values values.yaml \\\n        --version 2.34.0","chunkId":"install/kubernetes#4-install-coder-with-helm"},{"kind":"code","literal":"helm install coder coder-v2/coder \\\n        --namespace coder \\\n        --values values.yaml \\\n        --version 2.33.6","chunkId":"install/kubernetes#4-install-coder-with-helm"},{"kind":"code","literal":"helm install coder oci://ghcr.io/coder/chart/coder \\\n        --namespace coder \\\n        --values values.yaml \\\n        --version 2.33.6","chunkId":"install/kubernetes#4-install-coder-with-helm"},{"kind":"code","literal":"values.yaml","chunkId":"install/kubernetes#4-install-coder-with-helm"},{"kind":"code","literal":"kubectl get pods -n coder","chunkId":"install/kubernetes#4-install-coder-with-helm"},{"kind":"code","literal":"coder-*","chunkId":"install/kubernetes#4-install-coder-with-helm"},{"kind":"code","literal":"Running","chunkId":"install/kubernetes#4-install-coder-with-helm"},{"kind":"value","literal":"github.com","chunkId":"install/kubernetes#4-install-coder-with-helm"}]
sources: [{"chunkId":"install/kubernetes#4-install-coder-with-helm","url":"/docs/install/kubernetes#4-install-coder-with-helm","anchor":"4-install-coder-with-helm"}]
---

Walks through installing Coder with Helm: adding the chart repo, writing a values file that wires in the database secret and key settings, and choosing between mainline and stable versions from either the chart or OCI registry, then watching the pods come up.
