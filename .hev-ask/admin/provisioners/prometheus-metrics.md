---
id: "admin/provisioners#prometheus-metrics"
title: "External Provisioners"
heading: "Prometheus metrics"
group: "Administration"
order: 324
url: "/docs/admin/provisioners#prometheus-metrics"
anchor: "prometheus-metrics"
terms: ["prometheus","metrics","notes","provisioner","daemon","exports","http","endpoint","enabled","flag","environment","variable","configurable","address","advises","monitoring","pods","separately","coder","enable","localhost","2112","network","interface","port","either","coderprometheusenable","default","coderprometheusaddress","select","different","listen","provisioners","daemons","deployed","advised","monitor"]
hash: "afd2c9b71e7fc84c90e323852cebbad0d77c5dda355ac9bd2b590c7c8943ccbb"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_PROMETHEUS_ENABLE","chunkId":"admin/provisioners#prometheus-metrics"},{"kind":"code","literal":"--prometheus-enable","chunkId":"admin/provisioners#prometheus-metrics"},{"kind":"code","literal":"http://localhost:2112/","chunkId":"admin/provisioners#prometheus-metrics"},{"kind":"code","literal":"CODER_PROMETHEUS_ADDRESS","chunkId":"admin/provisioners#prometheus-metrics"},{"kind":"code","literal":"--prometheus-address \u003cnetwork-interface\u003e:\u003cport\u003e","chunkId":"admin/provisioners#prometheus-metrics"}]
sources: [{"chunkId":"admin/provisioners#prometheus-metrics","url":"/docs/admin/provisioners#prometheus-metrics","anchor":"prometheus-metrics"}]
---

Notes the provisioner daemon exports Prometheus metrics via an HTTP endpoint enabled by a flag or environment variable with a configurable address, and advises monitoring provisioner pods separately.
