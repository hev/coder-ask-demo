---
id: "install/registry-mirror-artifactory#step-5-configure-coder-server-or-provisioners"
title: "Mirror Coder Registry with Artifactory"
heading: "Step 5: Configure Coder Server or Provisioners"
group: "Tutorials"
order: 1063
url: "/docs/install/registry-mirror-artifactory#step-5-configure-coder-server-or-provisioners"
anchor: "step-5-configure-coder-server-or-provisioners"
terms: ["step","configure","coder","server","provisioners","explains","configuring","external","artifactory","mirror","mounting","terraform","config","file","kubernetes","secret","volume","docker","mount","approaches","kubectl","create","generic","terraformrc","volumes","name","secretname","volumemounts","mountpath","home","subpath","readonly","true","value","compose","yaml","services","environment","deployment","configuration"]
hash: "62aa527e05147704349fb83202e617f7aa61e798194541ecb609cc6fad20dfae"
mode: "agent-primary"
facts: [{"kind":"code","literal":"kubectl create secret generic terraform-config \\\n  --from-file=.terraformrc=./terraformrc \\\n  -n coder","chunkId":"install/registry-mirror-artifactory#step-5-configure-coder-server-or-provisioners"},{"kind":"code","literal":"coder:\n  volumes:\n    - name: terraform-config\n      secret:\n        secretName: terraform-config\n  volumeMounts:\n    - name: terraform-config\n      mountPath: /home/coder/.terraformrc\n      subPath: .terraformrc\n      readOnly: true\n  env:\n    - name: TF_CLI_CONFIG_FILE\n      value: /home/coder/.terraformrc","chunkId":"install/registry-mirror-artifactory#step-5-configure-coder-server-or-provisioners"},{"kind":"code","literal":"# docker-compose.yaml\nservices:\n  coder:\n    volumes:\n      - ./terraformrc:/home/coder/.terraformrc:ro\n    environment:\n      TF_CLI_CONFIG_FILE: /home/coder/.terraformrc","chunkId":"install/registry-mirror-artifactory#step-5-configure-coder-server-or-provisioners"},{"kind":"code","literal":".terraformrc","chunkId":"install/registry-mirror-artifactory#step-5-configure-coder-server-or-provisioners"}]
sources: [{"chunkId":"install/registry-mirror-artifactory#step-5-configure-coder-server-or-provisioners","url":"/docs/install/registry-mirror-artifactory#step-5-configure-coder-server-or-provisioners","anchor":"step-5-configure-coder-server-or-provisioners"}]
---

Explains configuring the Coder server or external provisioners to use the Artifactory mirror by mounting the Terraform config file, with Kubernetes secret-and-volume and Docker volume-mount approaches.
