---
id: "admin/integrations/kubernetes-logs#installation"
title: "Kubernetes Logging"
heading: "Installation"
group: "Administration"
order: 197
url: "/docs/admin/integrations/kubernetes-logs#installation"
anchor: "installation"
terms: ["installation","describes","installing","kubernetes","streaming","helm","chart","cluster","deployment","runs","coder","namespace","configured","repo","logstream","kube","https","install","including","http","running"]
hash: "4be2acbe71a35de76dca9f6b864cc842ac9662cd1733e5bd7c174aace909e9ab"
mode: "agent-primary"
facts: [{"kind":"code","literal":"helm repo add coder-logstream-kube https://helm.coder.com/logstream-kube\nhelm install coder-logstream-kube coder-logstream-kube/coder-logstream-kube \\\n    --namespace coder \\\n    --set url=\u003cyour-coder-url-including-http-or-https\u003e","chunkId":"admin/integrations/kubernetes-logs#installation"},{"kind":"code","literal":"coder-logstream-kube","chunkId":"admin/integrations/kubernetes-logs#installation"}]
sources: [{"chunkId":"admin/integrations/kubernetes-logs#installation","url":"/docs/admin/integrations/kubernetes-logs#installation","anchor":"installation"}]
---

Describes installing the Kubernetes log-streaming Helm chart on the cluster where the deployment runs, in the Coder namespace, configured with the deployment URL.
