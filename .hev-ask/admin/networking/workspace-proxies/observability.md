---
id: "admin/networking/workspace-proxies#observability"
title: "Workspace Proxies"
heading: "Observability"
group: "Administration"
order: 312
url: "/docs/admin/networking/workspace-proxies#observability"
anchor: "observability"
terms: ["observability","notes","workspace","proxy","exports","prometheus","metrics","http","endpoint","enabled","flag","environment","variable","configurable","listen","address","coder","enable","localhost","2112","network","interface","port","either","coderprometheusenable","default","coderprometheusaddress","select","different"]
hash: "cb2a45f947d23d1382f875604ccf6f8eb119a4384571545a0baf727b3f8fe016"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_PROMETHEUS_ENABLE","chunkId":"admin/networking/workspace-proxies#observability"},{"kind":"code","literal":"--prometheus-enable","chunkId":"admin/networking/workspace-proxies#observability"},{"kind":"code","literal":"http://localhost:2112/","chunkId":"admin/networking/workspace-proxies#observability"},{"kind":"code","literal":"CODER_PROMETHEUS_ADDRESS","chunkId":"admin/networking/workspace-proxies#observability"},{"kind":"code","literal":"--prometheus-address \u003cnetwork-interface\u003e:\u003cport\u003e","chunkId":"admin/networking/workspace-proxies#observability"}]
sources: [{"chunkId":"admin/networking/workspace-proxies#observability","url":"/docs/admin/networking/workspace-proxies#observability","anchor":"observability"}]
---

Notes that a workspace proxy exports Prometheus metrics via an HTTP endpoint enabled by a flag or environment variable, with a configurable listen address.
