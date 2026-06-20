---
id: "install/kubernetes#3-create-the-postgresql-secret"
title: "Kubernetes"
heading: "3. Create the PostgreSQL secret"
group: "Install"
order: 1029
url: "/docs/install/kubernetes#3-create-the-postgresql-secret"
anchor: "3-create-the-postgresql-secret"
terms: ["create","postgresql","secret","covers","creating","kubernetes","holding","connection","kubectl","generic","coder","literal","postgres","cluster","local","5432","sslmode","disable","database","string","case","self","managed","address"]
hash: "8c90dd82882b8dd2a19a08233de9cff3fb81aaaf8540c85827f4551f75dae102"
mode: "agent-primary"
facts: [{"kind":"code","literal":"kubectl create secret generic coder-db-url -n coder \\\n  --from-literal=url=\"postgres://coder:coder@postgresql.coder.svc.cluster.local:5432/coder?sslmode=disable\"","chunkId":"install/kubernetes#3-create-the-postgresql-secret"}]
sources: [{"chunkId":"install/kubernetes#3-create-the-postgresql-secret","url":"/docs/install/kubernetes#3-create-the-postgresql-secret","anchor":"3-create-the-postgresql-secret"}]
---

Covers creating a Kubernetes secret holding the PostgreSQL connection URL.
