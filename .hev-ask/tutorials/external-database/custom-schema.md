---
id: "tutorials/external-database#custom-schema"
title: "Using an External Database"
heading: "Custom schema"
group: "Tutorials"
order: 2612
url: "/docs/tutorials/external-database#custom-schema"
anchor: "custom-schema"
terms: ["custom","schema","higher","security","installations","dedicated","rather","public","create","search","path","parameter","connection","string","equivalent","setting","role","coder","uses","myschema","list","schemas","name","owner","postgres","rows","export","secret42","localhost","sslmode","disable","show","user","alter","psql","postgresql","html","elevated","requirements","advised"]
hash: "9ac31b209b0287e7b8ea4e2b4d06ba36f86b6c6caebd5bfd5c2ffc1331b453b6"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CREATE SCHEMA myschema;","chunkId":"tutorials/external-database#custom-schema"},{"kind":"code","literal":"List of schemas\n Name      | Owner\n-----------+----------\n myschema  | coder\n public    | postgres\n(2 rows)","chunkId":"tutorials/external-database#custom-schema"},{"kind":"code","literal":"export CODER_PG_CONNECTION_URL=\"postgres://coder:secret42@localhost/coder?sslmode=disable\u0026search_path=myschema\"","chunkId":"tutorials/external-database#custom-schema"},{"kind":"code","literal":"SHOW search_path;\n\nsearch_path\n--------------\n \"$user\", public","chunkId":"tutorials/external-database#custom-schema"},{"kind":"code","literal":"ALTER ROLE coder SET search_path = myschema;","chunkId":"tutorials/external-database#custom-schema"},{"kind":"code","literal":"psql -U coder","chunkId":"tutorials/external-database#custom-schema"},{"kind":"code","literal":"\\dn","chunkId":"tutorials/external-database#custom-schema"},{"kind":"code","literal":"search_path","chunkId":"tutorials/external-database#custom-schema"},{"kind":"code","literal":"psql","chunkId":"tutorials/external-database#custom-schema"},{"kind":"value","literal":"www.postgresql.org","chunkId":"tutorials/external-database#custom-schema"},{"kind":"value","literal":"ddl-schemas.html","chunkId":"tutorials/external-database#custom-schema"}]
sources: [{"chunkId":"tutorials/external-database#custom-schema","url":"/docs/tutorials/external-database#custom-schema","anchor":"custom-schema"}]
---

For higher-security installations, use a dedicated schema rather than the public one: create the schema, then add a search-path parameter to the connection string (equivalent to setting the role's search path) so Coder uses it.
