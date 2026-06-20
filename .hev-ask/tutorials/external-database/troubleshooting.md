---
id: "tutorials/external-database#troubleshooting"
title: "Using an External Database"
heading: "Troubleshooting"
group: "Tutorials"
order: 2614
url: "/docs/tutorials/external-database#troubleshooting"
anchor: "troubleshooting"
terms: ["troubleshooting","addresses","startup","failure","about","converting","null","string","indicates","schema","named","connection","search","path","missing","inaccessible","confirm","exists","role","permission","psql","coder","myschema","server","fails","currentschema","unsupported","please","make","sure","selected","searchpath","granted","permissions","access","should","present","listing"]
hash: "e3518e290cd898be59ca09cc49caaed1239c6d3b06e0225f0b4b44fe0b479db8"
mode: "agent-primary"
facts: [{"kind":"code","literal":"psql -U coder -c '\\dn'","chunkId":"tutorials/external-database#troubleshooting"},{"kind":"code","literal":"...\u0026search_path=myschema","chunkId":"tutorials/external-database#troubleshooting"}]
sources: [{"chunkId":"tutorials/external-database#troubleshooting","url":"/docs/tutorials/external-database#troubleshooting","anchor":"troubleshooting"}]
---

Addresses a startup failure about converting NULL to string, which indicates the schema named in the connection string's search path is missing or inaccessible; confirm the schema exists and the role has permission to it.
