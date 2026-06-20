---
id: "install/kubernetes#2-create-a-postgresql-instance"
title: "Kubernetes"
heading: "2. Create a PostgreSQL instance"
group: "Install"
order: 1028
url: "/docs/install/kubernetes#2-create-a-postgresql-instance"
anchor: "2-create-a-postgresql-instance"
terms: ["create","postgresql","instance","explains","coder","requires","external","database","presents","options","managed","cloud","offering","recommended","cluster","bitnami","chart","proof","concept","resulting","connection","install","helm","repo","https","charts","namespace","image","repository","bitnamilegacy","auth","username","password","primary","persistence","size","10gi","postgres","local","5432"]
hash: "524ab4b15cf8c634a6c02e023b2176cdd14902c0a870d8ab1924f65919bd4ed2"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# Install PostgreSQL\nhelm repo add bitnami https://charts.bitnami.com/bitnami\nhelm install postgresql bitnami/postgresql \\\n    --namespace coder \\\n    --set image.repository=bitnamilegacy/postgresql \\\n    --set auth.username=coder \\\n    --set auth.password=coder \\\n    --set auth.database=coder \\\n    --set primary.persistence.size=10Gi","chunkId":"install/kubernetes#2-create-a-postgresql-instance"},{"kind":"code","literal":"postgres://coder:coder@postgresql.coder.svc.cluster.local:5432/coder?sslmode=disable","chunkId":"install/kubernetes#2-create-a-postgresql-instance"},{"kind":"value","literal":"cloud.google.com","chunkId":"install/kubernetes#2-create-a-postgresql-instance"},{"kind":"value","literal":"aws.amazon.com","chunkId":"install/kubernetes#2-create-a-postgresql-instance"},{"kind":"value","literal":"docs.microsoft.com","chunkId":"install/kubernetes#2-create-a-postgresql-instance"},{"kind":"value","literal":"www.digitalocean.com","chunkId":"install/kubernetes#2-create-a-postgresql-instance"},{"kind":"value","literal":"github.com","chunkId":"install/kubernetes#2-create-a-postgresql-instance"},{"kind":"value","literal":"phoenixnap.com","chunkId":"install/kubernetes#2-create-a-postgresql-instance"}]
sources: [{"chunkId":"install/kubernetes#2-create-a-postgresql-instance","url":"/docs/install/kubernetes#2-create-a-postgresql-instance","anchor":"2-create-a-postgresql-instance"}]
---

Explains that Coder requires an external PostgreSQL database and presents two options: a managed cloud offering (recommended) or an in-cluster instance via the Bitnami chart for proof of concept, with the resulting connection URL.
