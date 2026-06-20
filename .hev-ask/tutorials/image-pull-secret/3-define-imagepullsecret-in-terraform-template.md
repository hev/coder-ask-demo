---
id: "tutorials/image-pull-secret#3-define-imagepullsecret-in-terraform-template"
title: "Template ImagePullSecrets"
heading: "3. Define ImagePullSecret in Terraform template"
group: "Tutorials"
order: 2649
url: "/docs/tutorials/image-pull-secret#3-define-imagepullsecret-in-terraform-template"
anchor: "3-define-imagepullsecret-in-terraform-template"
terms: ["define","imagepullsecret","terraform","template","reference","created","secret","workspace","adding","image","pull","secrets","argument","spec","same","level","container","definition","resource","kubernetes","metadata","must","namespace","workspaces","deployed","name","regcred","latest","example","below","imagepullsecrets","note","nested","kubernetespod"]
hash: "f3cbf60d16d9e1a3a39ca8890a30f387060323ef2093ac0dfc11ffb87966a12c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"resource \"kubernetes_pod\" \"dev\" {\n  metadata {\n    # this must be the same namespace where workspaces will be deployed\n    namespace = \"workspaces-namespace\"\n  }\n\n  spec {\n    image_pull_secrets {\n      name = \"regcred\"\n    }\n    container {\n      name  = \"dev\"\n      image = \"your-image:latest\"\n    }\n  }\n}","chunkId":"tutorials/image-pull-secret#3-define-imagepullsecret-in-terraform-template"},{"kind":"code","literal":"image_pull_secrets","chunkId":"tutorials/image-pull-secret#3-define-imagepullsecret-in-terraform-template"},{"kind":"code","literal":"container","chunkId":"tutorials/image-pull-secret#3-define-imagepullsecret-in-terraform-template"}]
sources: [{"chunkId":"tutorials/image-pull-secret#3-define-imagepullsecret-in-terraform-template","url":"/docs/tutorials/image-pull-secret#3-define-imagepullsecret-in-terraform-template","anchor":"3-define-imagepullsecret-in-terraform-template"}]
---

Reference the created secret in the workspace template by adding an image-pull-secrets argument to the pod spec at the same level as the container definition.
