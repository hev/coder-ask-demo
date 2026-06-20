---
id: "admin/integrations/multiple-kube-clusters#option-1-kubernetes-contexts-and-kubeconfig"
title: "Additional Kubernetes Clusters"
heading: "Option 1) Kubernetes contexts and kubeconfig"
group: "Administration"
order: 199
url: "/docs/admin/integrations/multiple-kube-clusters#option-1-kubernetes-contexts-and-kubeconfig"
anchor: "option-1-kubernetes-contexts-and-kubeconfig"
terms: ["option","kubernetes","contexts","kubeconfig","describes","first","multi","cluster","method","creating","multiple","mounting","secret","control","plane","copying","onto","adding","template","parameter","lets","developers","pick","context","workspace","kubectl","config","current","name","workspaces","europe","west2","central1","create","generic","coder","file","kube","volumes","mount"]
hash: "da6240684285ed6735c2dd74b7fa186e7d071a4260558606614360a8fade5e38"
mode: "agent-primary"
facts: [{"kind":"code","literal":"kubectl config get-contexts\n\nCURRENT   NAME                        CLUSTER\n          workspaces-europe-west2-c   workspaces-europe-west2-c\n*         workspaces-us-central1-a    workspaces-us-central1-a","chunkId":"admin/integrations/multiple-kube-clusters#option-1-kubernetes-contexts-and-kubeconfig"},{"kind":"code","literal":"kubectl create secret generic kubeconfig-secret -n coder --from-file=~/.kube/config","chunkId":"admin/integrations/multiple-kube-clusters#option-1-kubernetes-contexts-and-kubeconfig"},{"kind":"code","literal":"coder:\n  # ...\n  volumes:\n    - name: \"kubeconfig-mount\"\n      secret:\n        secretName: \"kubeconfig-secret\"\n  volumeMounts:\n    - name: \"kubeconfig-mount\"\n      mountPath: \"/mnt/secrets/kube\"\n      readOnly: true","chunkId":"admin/integrations/multiple-kube-clusters#option-1-kubernetes-contexts-and-kubeconfig"},{"kind":"code","literal":"coder","chunkId":"admin/integrations/multiple-kube-clusters#option-1-kubernetes-contexts-and-kubeconfig"},{"kind":"code","literal":"/home/coder/.kube/config","chunkId":"admin/integrations/multiple-kube-clusters#option-1-kubernetes-contexts-and-kubeconfig"},{"kind":"value","literal":"kubernetes.io","chunkId":"admin/integrations/multiple-kube-clusters#option-1-kubernetes-contexts-and-kubeconfig"},{"kind":"value","literal":"github.com","chunkId":"admin/integrations/multiple-kube-clusters#option-1-kubernetes-contexts-and-kubeconfig"}]
sources: [{"chunkId":"admin/integrations/multiple-kube-clusters#option-1-kubernetes-contexts-and-kubeconfig","url":"/docs/admin/integrations/multiple-kube-clusters#option-1-kubernetes-contexts-and-kubeconfig","anchor":"option-1-kubernetes-contexts-and-kubeconfig"}]
---

Describes the first multi-cluster method: creating a kubeconfig with multiple contexts, mounting it as a secret for a Kubernetes control plane or copying it onto a VM, then adding a template parameter that lets developers pick a cluster context when creating a workspace.
