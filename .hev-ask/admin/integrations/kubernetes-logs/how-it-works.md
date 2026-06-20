---
id: "admin/integrations/kubernetes-logs#how-it-works"
title: "Kubernetes Logging"
heading: "How it works"
group: "Administration"
order: 196
url: "/docs/admin/integrations/kubernetes-logs#how-it-works"
anchor: "how-it-works"
terms: ["works","explains","logging","tool","uses","kubernetes","informers","stream","event","data","watching","pods","whose","containers","carry","coder","agent","token","forwarding","events","logs","authenticated","github","provides","streams","server","logstream","kube","listens","creation","coderagenttoken","environment","variable","streamed","authentication","more","details","repository"]
hash: "5509dc0c7fe40c0ff5a6a3424faad38ec63b713301230bac5338ca2edb34e7cc"
mode: "agent-primary"
facts: [{"kind":"value","literal":"pkg.go.dev","chunkId":"admin/integrations/kubernetes-logs#how-it-works"},{"kind":"value","literal":"k8s.io","chunkId":"admin/integrations/kubernetes-logs#how-it-works"},{"kind":"value","literal":"github.com","chunkId":"admin/integrations/kubernetes-logs#how-it-works"}]
sources: [{"chunkId":"admin/integrations/kubernetes-logs#how-it-works","url":"/docs/admin/integrations/kubernetes-logs#how-it-works","anchor":"how-it-works"}]
---

Explains that the logging tool uses the Kubernetes informers API to stream pod and event data, watching for pods whose containers carry the Coder agent token and forwarding all pod events as logs to the Coder API authenticated with that token.
