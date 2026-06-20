---
id: "tutorials/faqs#im-using-the-built-in-postgres-database-and-forgot-admin-email-i-set-up"
title: "FAQs"
heading: "I'm using the built-in Postgres database and forgot admin email I set up"
group: "Tutorials"
order: 2636
url: "/docs/tutorials/faqs#im-using-the-built-in-postgres-database-and-forgot-admin-email-i-set-up"
anchor: "im-using-the-built-in-postgres-database-and-forgot-admin-email-i-set-up"
terms: ["built","postgres","database","forgot","admin","email","recover","forgotten","retrieve","connection","coder","server","command","connect","psql","query","users","table","restart","password","still","required","builtin","localhost","53737","sslmode","disable","below","includes","user","select","pull","need"]
hash: "5929d6075d8dcd9c6e4bb2dd64ede8a0a43dcc97372bf35fbf486a0ce1eec266"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder server postgres-builtin-url\npsql \"postgres://coder@localhost:53737/coder?sslmode=disable\u0026password=I2S...pTk\"","chunkId":"tutorials/faqs#im-using-the-built-in-postgres-database-and-forgot-admin-email-i-set-up"},{"kind":"code","literal":"coder server","chunkId":"tutorials/faqs#im-using-the-built-in-postgres-database-and-forgot-admin-email-i-set-up"},{"kind":"code","literal":"psql","chunkId":"tutorials/faqs#im-using-the-built-in-postgres-database-and-forgot-admin-email-i-set-up"},{"kind":"code","literal":"users","chunkId":"tutorials/faqs#im-using-the-built-in-postgres-database-and-forgot-admin-email-i-set-up"}]
sources: [{"chunkId":"tutorials/faqs#im-using-the-built-in-postgres-database-and-forgot-admin-email-i-set-up","url":"/docs/tutorials/faqs#im-using-the-built-in-postgres-database-and-forgot-admin-email-i-set-up","anchor":"im-using-the-built-in-postgres-database-and-forgot-admin-email-i-set-up"}]
---

To recover a forgotten admin email when using the built-in Postgres, retrieve the connection URL via a Coder server command, connect with psql and query the users table, then restart the server and log in (the password is still required).
