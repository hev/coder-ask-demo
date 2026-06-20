---
id: "tutorials/gcp-to-aws#5-set-identity-token-in-coder-control-plane"
title: "Google to AWS Federation"
heading: "5. Set identity token in Coder control plane"
group: "Tutorials"
order: 2644
url: "/docs/tutorials/gcp-to-aws#5-set-identity-token-in-coder-control-plane"
anchor: "5-set-identity-token-in-coder-control-plane"
terms: ["identity","token","coder","control","plane","place","generated","read","write","file","host","kubernetes","store","secret","mount","home","kubectl","create","generic","literal","enter","here","volumes","name","secretname","volumemounts","mountpath","readonly","true","need","created","previous","step","location","follow","below","steps","specific","deployment","type"]
hash: "adf0a54c0b8f98ca1f0b48b0cd61d4add336c788f88867619d0ae674fb88aaad"
mode: "agent-primary"
facts: [{"kind":"code","literal":"/home/coder/.aws/gcp-identity-token","chunkId":"tutorials/gcp-to-aws#5-set-identity-token-in-coder-control-plane"},{"kind":"code","literal":"kubectl create secret generic gcp-identity-token -n coder --from-literal=token=\u003center-token-here\u003e","chunkId":"tutorials/gcp-to-aws#5-set-identity-token-in-coder-control-plane"},{"kind":"code","literal":"coder:\n  volumes:\n    - name: \"gcp-identity-mount\"\n      secret:\n        secretName: \"gcp-identity-token\"\n  volumeMounts:\n    - name: \"gcp-identity-mount\"\n      mountPath: \"/home/coder/.aws/gcp-identity-token\"\n      readOnly: true","chunkId":"tutorials/gcp-to-aws#5-set-identity-token-in-coder-control-plane"},{"kind":"code","literal":"/home/coder","chunkId":"tutorials/gcp-to-aws#5-set-identity-token-in-coder-control-plane"}]
sources: [{"chunkId":"tutorials/gcp-to-aws#5-set-identity-token-in-coder-control-plane","url":"/docs/tutorials/gcp-to-aws#5-set-identity-token-in-coder-control-plane","anchor":"5-set-identity-token-in-coder-control-plane"}]
---

Place the generated identity token where Coder can read it: for a VM control plane write it to a file on the host, and for Kubernetes store it as a secret and mount it into the Coder pod.
