---
id: "tutorials/external-database#basic-configuration"
title: "Using an External Database"
heading: "Basic configuration"
group: "Tutorials"
order: 2611
url: "/docs/tutorials/external-database#basic-configuration"
anchor: "basic-configuration"
terms: ["basic","configuration","before","starting","coder","prepare","external","database","creating","role","access","supply","connection","string","through","postgres","environment","variable","create","login","superuser","password","secret42","export","localhost","sslmode","disable","psql","server","remember","must","created","defined","variables","client","requires","provided","coderpgconnectionurl"]
hash: "9ad7cb32d1d0c6dbfaa8ebbede84c4d72d49372ae8cc7478c1947a3b8bfc5348"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CREATE ROLE coder LOGIN SUPERUSER PASSWORD 'secret42';","chunkId":"tutorials/external-database#basic-configuration"},{"kind":"code","literal":"CREATE DATABASE coder;","chunkId":"tutorials/external-database#basic-configuration"},{"kind":"code","literal":"export CODER_PG_CONNECTION_URL=\"postgres://coder:secret42@localhost/coder?sslmode=disable\"","chunkId":"tutorials/external-database#basic-configuration"},{"kind":"code","literal":"psql","chunkId":"tutorials/external-database#basic-configuration"},{"kind":"code","literal":"psql -U coder","chunkId":"tutorials/external-database#basic-configuration"},{"kind":"code","literal":"CODER_PG_CONNECTION_URL","chunkId":"tutorials/external-database#basic-configuration"}]
sources: [{"chunkId":"tutorials/external-database#basic-configuration","url":"/docs/tutorials/external-database#basic-configuration","anchor":"basic-configuration"}]
---

Before starting Coder, prepare the external database by creating a role and a database the role can access, then supply Coder the connection string through its Postgres connection-URL environment variable.
