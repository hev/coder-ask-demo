---
id: "tutorials/postgres-ssl#server-verification-client-verifies-the-server"
title: "Postgres SSL"
heading: "Server verification (client verifies the server)"
group: "Tutorials"
order: 2664
url: "/docs/tutorials/postgres-ssl#server-verification-client-verifies-the-server"
anchor: "server-verification-client-verifies-the-server"
terms: ["server","verification","client","verifies","covers","coder","database","store","certificate","chain","kubernetes","secret","mount","helm","connection","full","mode","pointing","root","kubectl","create","postgres","certs","cert","volumes","name","secretname","volumemounts","mountpath","home","postgresql","readonly","true","user","password","databasehost","port","sslmode","verify","sslrootcert"]
hash: "27c66a028805d52d1615ddbcd4266bd579e629b92d411911c78590e695194981"
mode: "agent-primary"
facts: [{"kind":"code","literal":"kubectl create secret tls postgres-certs -n coder --key=\"postgres-root.key\" --cert=\"postgres-root.crt\"","chunkId":"tutorials/postgres-ssl#server-verification-client-verifies-the-server"},{"kind":"code","literal":"coder:\n  volumes:\n    - name: \"pg-certs-mount\"\n      secret:\n        secretName: \"postgres-certs\"\n  volumeMounts:\n    - name: \"pg-certs-mount\"\n      mountPath: \"$HOME/.postgresql/postgres-root.crt\"\n      readOnly: true","chunkId":"tutorials/postgres-ssl#server-verification-client-verifies-the-server"},{"kind":"code","literal":"postgres://\u003cuser\u003e:\u003cpassword\u003e@databasehost:\u003cport\u003e/\u003cdb-name\u003e?sslmode=verify-full\u0026sslrootcert=\"/home/coder/.postgresql/postgres-root.crt\"","chunkId":"tutorials/postgres-ssl#server-verification-client-verifies-the-server"},{"kind":"value","literal":"www.postgresql.org","chunkId":"tutorials/postgres-ssl#server-verification-client-verifies-the-server"},{"kind":"value","literal":"libpq-ssl.html","chunkId":"tutorials/postgres-ssl#server-verification-client-verifies-the-server"}]
sources: [{"chunkId":"tutorials/postgres-ssl#server-verification-client-verifies-the-server","url":"/docs/tutorials/postgres-ssl#server-verification-client-verifies-the-server","anchor":"server-verification-client-verifies-the-server"}]
---

Covers server verification, where Coder verifies the database: store the database's CA certificate chain as a Kubernetes secret, mount it via Helm, and set the connection URL to full verification mode pointing at the root certificate.
