---
id: "tutorials/postgres-ssl#client-verification-server-verifies-the-client"
title: "Postgres SSL"
heading: "Client verification (server verifies the client)"
group: "Tutorials"
order: 2663
url: "/docs/tutorials/postgres-ssl#client-verification-server-verifies-the-client"
anchor: "client-verification-server-verifies-the-client"
terms: ["client","verification","server","verifies","covers","database","coder","create","certificate","kubernetes","secret","mount","helm","reference","cert","postgres","connection","kubectl","certs","volumes","name","secretname","volumemounts","mountpath","home","postgresql","readonly","true","user","password","databasehost","port","sslmode","require","sslcert","sslkey","cluster","already","present","define"]
hash: "9ba495f19b5bb981d2dac1f46df84dda1ce09c9f8d563d31ce3ada84300ef73a"
mode: "agent-primary"
facts: [{"kind":"code","literal":"kubectl create secret tls postgres-certs -n coder --key=\"postgres.key\" --cert=\"postgres.crt\"","chunkId":"tutorials/postgres-ssl#client-verification-server-verifies-the-client"},{"kind":"code","literal":"coder:\n  volumes:\n    - name: \"pg-certs-mount\"\n      secret:\n        secretName: \"postgres-certs\"\n  volumeMounts:\n    - name: \"pg-certs-mount\"\n      mountPath: \"$HOME/.postgresql\"\n      readOnly: true","chunkId":"tutorials/postgres-ssl#client-verification-server-verifies-the-client"},{"kind":"code","literal":"postgres://\u003cuser\u003e:\u003cpassword\u003e@databasehost:\u003cport\u003e/\u003cdb-name\u003e?sslmode=require\u0026sslcert=\"$HOME/.postgresql/postgres.crt\u0026sslkey=$HOME/.postgresql/postgres.key\"","chunkId":"tutorials/postgres-ssl#client-verification-server-verifies-the-client"}]
sources: [{"chunkId":"tutorials/postgres-ssl#client-verification-server-verifies-the-client","url":"/docs/tutorials/postgres-ssl#client-verification-server-verifies-the-client","anchor":"client-verification-server-verifies-the-client"}]
---

Covers client verification, where the database server verifies Coder: create the client certificate as a Kubernetes secret, mount it into the Coder pod via Helm, and reference the cert and key in the Postgres connection URL.
