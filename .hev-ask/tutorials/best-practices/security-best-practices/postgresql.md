---
id: "tutorials/best-practices/security-best-practices#postgresql"
title: "Security - best practices"
heading: "PostgreSQL"
group: "Tutorials"
order: 2590
url: "/docs/tutorials/best-practices/security-best-practices#postgresql"
anchor: "postgresql"
terms: ["postgresql","securing","postgres","holds","terraform","state","tokens","strong","random","password","passed","environment","variable","kubernetes","secret","require","verified","connections","enable","full","disk","encryption","optionally","coder","separate","sensitive","data","proper","rotation","sslmode","verify","persistent","datastore","underlying","entire","deployment","database","compromised","leave","every"]
hash: "3eaef90df5f4ecfdbeffafe9fe7f950c20bc2aa1d9a0467be8223182b1af3f2b"
mode: "agent-primary"
facts: [{"kind":"code","literal":"sslmode=verify-full","chunkId":"tutorials/best-practices/security-best-practices#postgresql"},{"kind":"flag","literal":"--postgres-url","chunkId":"tutorials/best-practices/security-best-practices#postgresql"}]
sources: [{"chunkId":"tutorials/best-practices/security-best-practices#postgresql","url":"/docs/tutorials/best-practices/security-best-practices#postgresql","anchor":"postgresql"}]
---

Securing Postgres, which holds Terraform state and tokens: use a strong random password passed via environment variable or Kubernetes secret, require verified TLS connections, enable full-disk encryption, and optionally use Coder's separate-key encryption for sensitive data with proper key rotation.
