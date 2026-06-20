---
id: "install/rancher#create-the-database-connection-secret"
title: "Rancher"
heading: "Create the database connection secret"
group: "Install"
order: 1048
url: "/docs/install/rancher#create-the-database-connection-secret"
anchor: "create-the-database-connection-secret"
terms: ["create","database","connection","secret","covers","creating","kubernetes","postgresql","noting","managed","users","should","substitute","their","credentials","kubectl","generic","coder","literal","postgres","cluster","local","5432","sslmode","disable","important","service","replace","specific"]
hash: "6035c4170fcbf369ad1d3d82ecf3e966d498568071e079f2e52c29d8cec0bb8e"
mode: "agent-primary"
facts: [{"kind":"code","literal":"kubectl create secret generic coder-db-url -n coder \\\n  --from-literal=url=\"postgres://coder:coder@coder-db-postgresql.coder.svc.cluster.local:5432/coder?sslmode=disable\"","chunkId":"install/rancher#create-the-database-connection-secret"}]
sources: [{"chunkId":"install/rancher#create-the-database-connection-secret","url":"/docs/install/rancher#create-the-database-connection-secret","anchor":"create-the-database-connection-secret"}]
---

Covers creating a Kubernetes secret with the PostgreSQL connection URL, noting that managed-database users should substitute their own credentials.
