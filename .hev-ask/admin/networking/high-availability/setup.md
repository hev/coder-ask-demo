---
id: "admin/networking/high-availability#setup"
title: "High Availability"
heading: "Setup"
group: "Administration"
order: 288
url: "/docs/admin/networking/high-availability#setup"
anchor: "setup"
terms: ["setup","explains","coder","enters","mode","automatically","multiple","instances","connect","same","postgres","endpoint","node","needs","relay","inter","communication","only","required","embedded","ignored","custom","relays","provides","example","multi","configuration","notes","migration","considerations","upgrading","deployments","derp","server","access","http","address","https","corp","simultaneously"]
hash: "fc4bfc0b0c17e06b7a1d397a70944399bbaa9e26106526d055938c4b0d19266a"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_DERP_SERVER_RELAY_URL","chunkId":"admin/networking/high-availability#setup"},{"kind":"code","literal":"CODER_ACCESS_URL","chunkId":"admin/networking/high-availability#setup"},{"kind":"code","literal":"CODER_HTTP_ADDRESS","chunkId":"admin/networking/high-availability#setup"},{"kind":"code","literal":"coder-1","chunkId":"admin/networking/high-availability#setup"},{"kind":"code","literal":"*:80","chunkId":"admin/networking/high-availability#setup"},{"kind":"code","literal":"http://10.0.0.1:80","chunkId":"admin/networking/high-availability#setup"},{"kind":"code","literal":"https://coder.big.corp","chunkId":"admin/networking/high-availability#setup"},{"kind":"code","literal":"coder-2","chunkId":"admin/networking/high-availability#setup"},{"kind":"code","literal":"http://10.0.0.2:80","chunkId":"admin/networking/high-availability#setup"},{"kind":"code","literal":"coder-3","chunkId":"admin/networking/high-availability#setup"},{"kind":"code","literal":"http://10.0.0.3:80","chunkId":"admin/networking/high-availability#setup"}]
sources: [{"chunkId":"admin/networking/high-availability#setup","url":"/docs/admin/networking/high-availability#setup","anchor":"setup"}]
---

Explains that Coder enters HA mode automatically when multiple instances connect to the same Postgres endpoint, and that each node needs a relay URL for inter-node communication (only required with the embedded relay, ignored with custom relays). Provides an example multi-node configuration and notes migration considerations when upgrading HA deployments.
