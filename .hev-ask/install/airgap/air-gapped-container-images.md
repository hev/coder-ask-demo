---
id: "install/airgap#air-gapped-container-images"
title: "Air-gapped Deployments"
heading: "Air-gapped container images"
group: "Install"
order: 988
url: "/docs/install/airgap#air-gapped-container-images"
anchor: "air-gapped-container-images"
terms: ["gapped","container","images","walks","through","building","custom","coder","server","image","docker","kubernetes","bundles","terraform","providers","explains","filesystem","network","mirror","templates","resolve","offline","includes","corresponding","compose","helm","value","adjustments","example","tfrc","provider","installation","path","home","plugins","https","mkdir","yaml","registry","github"]
hash: "2645b3641971ad87a714d414c924f5a12f0f5ef3fa47232dad222a037bb961f1"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# filesystem-mirror-example.tfrc\nprovider_installation {\n  filesystem_mirror {\n    path = \"/home/coder/.terraform.d/plugins\"\n  }\n}","chunkId":"install/airgap#air-gapped-container-images"},{"kind":"code","literal":"# network-mirror-example.tfrc\nprovider_installation {\n  network_mirror {\n    url = \"https://terraform.example.com/providers/\"\n  }\n}","chunkId":"install/airgap#air-gapped-container-images"},{"kind":"code","literal":"mkdir $HOME/plugins","chunkId":"install/airgap#air-gapped-container-images"},{"kind":"code","literal":"vim compose.yaml","chunkId":"install/airgap#air-gapped-container-images"},{"kind":"code","literal":"plugins","chunkId":"install/airgap#air-gapped-container-images"},{"kind":"value","literal":"www.terraform.io","chunkId":"install/airgap#air-gapped-container-images"},{"kind":"value","literal":"registry.terraform.io","chunkId":"install/airgap#air-gapped-container-images"},{"kind":"value","literal":"github.com","chunkId":"install/airgap#air-gapped-container-images"},{"kind":"value","literal":"install.go","chunkId":"install/airgap#air-gapped-container-images"},{"kind":"value","literal":"compose.yaml","chunkId":"install/airgap#air-gapped-container-images"}]
sources: [{"chunkId":"install/airgap#air-gapped-container-images","url":"/docs/install/airgap#air-gapped-container-images","anchor":"air-gapped-container-images"}]
---

Walks through building a custom Coder server image for Docker or Kubernetes that bundles Terraform and its providers, and explains using a filesystem or network mirror so templates can resolve providers offline. Includes the corresponding Docker Compose and Helm value adjustments.
