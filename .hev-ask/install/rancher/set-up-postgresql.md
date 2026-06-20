---
id: "install/rancher#set-up-postgresql"
title: "Rancher"
heading: "Set up PostgreSQL"
group: "Install"
order: 1054
url: "/docs/install/rancher#set-up-postgresql"
anchor: "set-up-postgresql"
terms: ["postgresql","explains","requirement","rancher","installs","recommending","managed","service","production","while","offering","cluster","bitnami","option","resulting","connection","helm","repo","https","charts","install","coder","image","repository","bitnamilegacy","namespace","auth","username","password","database","persistence","size","10gi","postgres","local","5432","sslmode","disable","cloud","google"]
hash: "9bbe50d4051cce4881fff4bdae10010dfb9668b05fb9ebf0743ac05efeeb5fd5"
mode: "agent-primary"
facts: [{"kind":"code","literal":"helm repo add bitnami https://charts.bitnami.com/bitnami\nhelm install coder-db bitnami/postgresql \\\n    --set image.repository=bitnamilegacy/postgresql \\\n    --namespace coder \\\n    --set auth.username=coder \\\n    --set auth.password=coder \\\n    --set auth.database=coder \\\n    --set persistence.size=10Gi","chunkId":"install/rancher#set-up-postgresql"},{"kind":"code","literal":"postgres://coder:coder@coder-db-postgresql.coder.svc.cluster.local:5432/coder?sslmode=disable","chunkId":"install/rancher#set-up-postgresql"},{"kind":"value","literal":"cloud.google.com","chunkId":"install/rancher#set-up-postgresql"},{"kind":"value","literal":"aws.amazon.com","chunkId":"install/rancher#set-up-postgresql"},{"kind":"value","literal":"docs.microsoft.com","chunkId":"install/rancher#set-up-postgresql"},{"kind":"value","literal":"www.digitalocean.com","chunkId":"install/rancher#set-up-postgresql"},{"kind":"value","literal":"github.com","chunkId":"install/rancher#set-up-postgresql"}]
sources: [{"chunkId":"install/rancher#set-up-postgresql","url":"/docs/install/rancher#set-up-postgresql","anchor":"set-up-postgresql"}]
---

Explains the PostgreSQL requirement for Rancher installs, recommending a managed service for production while offering an in-cluster Bitnami option for non-production, with the resulting connection URL.
