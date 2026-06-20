---
id: "tutorials/best-practices/scale-coder#coder-server"
title: "Scaling best practices"
heading: "Coder Server"
group: "Administration"
order: 2580
url: "/docs/tutorials/best-practices/scale-coder#coder-server"
anchor: "coder-server"
terms: ["coder","server","recommendations","scale","deploy","multiple","instances","anti","affinity","region","availability","keep","near","postgres","latency","prefer","vertical","horizontal","scaling","avoid","autoscaling","plan","upgrades","during","maintenance","windows","since","stopping","instance","briefly","disconnects","users","port","forward","locality","increased","concern","least","three","spread"]
hash: "6482b66891cba3c584fb758c0acd1ef4ad4c83ec34ebf27623c2f769a0fc27f9"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder ssh","chunkId":"tutorials/best-practices/scale-coder#coder-server"},{"kind":"code","literal":"coder port-forward","chunkId":"tutorials/best-practices/scale-coder#coder-server"}]
sources: [{"chunkId":"tutorials/best-practices/scale-coder#coder-server","url":"/docs/tutorials/best-practices/scale-coder#coder-server","anchor":"coder-server"}]
---

Recommendations for Coder Server at scale: deploy multiple instances with anti-affinity in one region for availability, keep them near Postgres with low latency, prefer vertical over horizontal scaling, avoid autoscaling, and plan upgrades during maintenance windows since stopping an instance briefly disconnects its users.
