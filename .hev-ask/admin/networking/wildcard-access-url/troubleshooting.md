---
id: "admin/networking/wildcard-access-url#troubleshooting"
title: "Wildcard Access URL"
heading: "Troubleshooting"
group: "Administration"
order: 307
url: "/docs/admin/networking/wildcard-access-url#troubleshooting"
anchor: "troubleshooting"
terms: ["troubleshooting","provides","steps","workspace","applications","accessible","verify","wildcard","access","environment","variable","deployment","settings","check","resolution","subdomains","ensure","certificates","cover","domain","confirm","resources","subdomain","enabled","test","coder","example","nslookup","true","working","coderwildcardaccessurl","configured","correctly","dashboard","matches","restart","server","made","changes","template"]
hash: "51f9262fcd64cceaf91cd34cc79eaec2057a1f0d79352ec66f7afda03763e517"
mode: "agent-primary"
facts: [{"kind":"code","literal":"dig test.coder.example.com\n   nslookup test.coder.example.com","chunkId":"admin/networking/wildcard-access-url#troubleshooting"},{"kind":"code","literal":"CODER_WILDCARD_ACCESS_URL","chunkId":"admin/networking/wildcard-access-url#troubleshooting"},{"kind":"code","literal":"*.coder.example.com","chunkId":"admin/networking/wildcard-access-url#troubleshooting"},{"kind":"code","literal":"coder_app","chunkId":"admin/networking/wildcard-access-url#troubleshooting"},{"kind":"code","literal":"subdomain = true","chunkId":"admin/networking/wildcard-access-url#troubleshooting"},{"kind":"value","literal":"e.g","chunkId":"admin/networking/wildcard-access-url#troubleshooting"}]
sources: [{"chunkId":"admin/networking/wildcard-access-url#troubleshooting","url":"/docs/admin/networking/wildcard-access-url#troubleshooting","anchor":"troubleshooting"}]
---

Provides troubleshooting steps when workspace applications are not accessible: verify the wildcard access URL environment variable in deployment settings, check DNS resolution for wildcard subdomains, ensure TLS certificates cover the wildcard domain, and confirm app resources have subdomain enabled.
