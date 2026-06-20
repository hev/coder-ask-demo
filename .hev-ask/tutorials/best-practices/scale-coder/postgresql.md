---
id: "tutorials/best-practices/scale-coder#postgresql"
title: "Scaling best practices"
heading: "PostgreSQL"
group: "Administration"
order: 2584
url: "/docs/tutorials/best-practices/scale-coder#postgresql"
anchor: "postgresql"
terms: ["postgresql","postgres","coder","primary","datastore","coordination","layer","keep","latency","server","scale","vertically","tune","connection","pool","open","idle","connections","while","monitoring","capacity","churn","metrics","decide","adjust","settings","listen","notify","conn","increase","wait","duration","seconds","total","count","interval","rate","closed","persistence","deployment"]
hash: "2aee62fe28fe44e0e3342449dc0b3ad6e2af49447feaf14b5e9f219a6e9d670e"
mode: "agent-primary"
facts: [{"kind":"code","literal":"LISTEN","chunkId":"tutorials/best-practices/scale-coder#postgresql"},{"kind":"code","literal":"NOTIFY","chunkId":"tutorials/best-practices/scale-coder#postgresql"},{"kind":"code","literal":"max_connections","chunkId":"tutorials/best-practices/scale-coder#postgresql"},{"kind":"code","literal":"--postgres-conn-max-open","chunkId":"tutorials/best-practices/scale-coder#postgresql"},{"kind":"code","literal":"CODER_PG_CONN_MAX_OPEN","chunkId":"tutorials/best-practices/scale-coder#postgresql"},{"kind":"code","literal":"--postgres-conn-max-idle","chunkId":"tutorials/best-practices/scale-coder#postgresql"},{"kind":"code","literal":"CODER_PG_CONN_MAX_IDLE","chunkId":"tutorials/best-practices/scale-coder#postgresql"},{"kind":"code","literal":"go_sql_max_open_connections - go_sql_in_use_connections","chunkId":"tutorials/best-practices/scale-coder#postgresql"},{"kind":"code","literal":"sum by (pod) (increase(go_sql_wait_duration_seconds_total[1m]))","chunkId":"tutorials/best-practices/scale-coder#postgresql"},{"kind":"code","literal":"sum by (pod) (increase(go_sql_wait_count_total[$__interval]))","chunkId":"tutorials/best-practices/scale-coder#postgresql"},{"kind":"code","literal":"sum(rate(go_sql_max_idle_closed_total[$__rate_interval]))","chunkId":"tutorials/best-practices/scale-coder#postgresql"},{"kind":"code","literal":"--pg-conn-max-idle","chunkId":"tutorials/best-practices/scale-coder#postgresql"},{"kind":"code","literal":"--pg-conn-max-open","chunkId":"tutorials/best-practices/scale-coder#postgresql"},{"kind":"value","literal":"i.e","chunkId":"tutorials/best-practices/scale-coder#postgresql"}]
sources: [{"chunkId":"tutorials/best-practices/scale-coder#postgresql","url":"/docs/tutorials/best-practices/scale-coder#postgresql","anchor":"postgresql"}]
---

Postgres is Coder's primary datastore and coordination layer; keep it low-latency to Coder Server, scale it vertically, and tune the connection pool (max open and idle connections) while monitoring pool capacity and churn metrics to decide when to adjust settings.
