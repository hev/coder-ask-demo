---
id: "admin/setup#postgresql-database"
title: "Setup"
heading: "PostgreSQL Database"
group: "Administration"
order: 371
url: "/docs/admin/setup#postgresql-database"
anchor: "postgresql-database"
terms: ["postgresql","database","explains","coder","stores","users","workspace","metadata","deployment","data","configured","connection","built","downloaded","none","notes","minimum","supported","postgres","version","obtain","steps","migrate","external","server","builtin","psql","localhost","49627","sslmode","disable","password","serve","dump","string","repo1","maven","uses","store","other"]
hash: "284adee6ee723985cd948ff1a8deb6f85a94f25d7001052bfe51aaa5528aed9c"
mode: "agent-primary"
facts: [{"kind":"code","literal":"$ coder server postgres-builtin-url\npsql \"postgres://coder@localhost:49627/coder?sslmode=disable\u0026password=feU...yI1\"","chunkId":"admin/setup#postgresql-database"},{"kind":"code","literal":"CODER_PG_CONNECTION_URL","chunkId":"admin/setup#postgresql-database"},{"kind":"code","literal":"psql","chunkId":"admin/setup#postgresql-database"},{"kind":"code","literal":"coder server postgres-builtin-serve","chunkId":"admin/setup#postgresql-database"},{"kind":"code","literal":"coder server postgres-builtin-url","chunkId":"admin/setup#postgresql-database"},{"kind":"code","literal":"pg_dump \u003cbuilt-in-connection-string\u003e \u003e coder.sql","chunkId":"admin/setup#postgresql-database"},{"kind":"code","literal":"psql \u003cexternal-connection-string\u003e \u003c coder.sql","chunkId":"admin/setup#postgresql-database"},{"kind":"code","literal":"CODER_PG_CONNECTION_URL=\u003cexternal-connection-string\u003e","chunkId":"admin/setup#postgresql-database"},{"kind":"value","literal":"repo1.maven.org","chunkId":"admin/setup#postgresql-database"}]
sources: [{"chunkId":"admin/setup#postgresql-database","url":"/docs/admin/setup#postgresql-database","anchor":"postgresql-database"}]
---

Explains that Coder stores users, workspace metadata, and deployment data in PostgreSQL, configured by a connection URL, and that a built-in PostgreSQL is downloaded and used if none is set. Notes the minimum supported Postgres version, how to obtain the built-in connection URL, and the steps to migrate from the built-in database to an external one.
