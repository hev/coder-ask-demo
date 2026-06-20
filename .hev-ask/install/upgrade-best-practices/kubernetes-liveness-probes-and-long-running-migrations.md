---
id: "install/upgrade-best-practices#kubernetes-liveness-probes-and-long-running-migrations"
title: "Upgrading Best Practices"
heading: "Kubernetes liveness probes and long-running migrations"
group: "Install"
order: 1102
url: "/docs/install/upgrade-best-practices#kubernetes-liveness-probes-and-long-running-migrations"
anchor: "kubernetes-liveness-probes-and-long-running-migrations"
terms: ["kubernetes","liveness","probes","long","running","migrations","explains","kill","pods","during","disabled","default","recent","chart","versions","diagnose","probe","caused","restarts","disable","before","upgrading","check","events","coder","deployment","kubectl","field","selector","involvedobject","name","namespace","logs","migration","progress","previous","edit","crashloopbackoff","failed","livenessprobe"]
hash: "1d08fc64310bae867cb174177e0c194827d2a8bf25a3edb1eaef3180efcd7385"
mode: "agent-primary"
facts: [{"kind":"code","literal":"# Check events for the Coder deployment\nkubectl get events --field-selector involvedObject.name=coder -n \u003cnamespace\u003e\n\n# Check pod logs for migration progress\nkubectl logs -l app.kubernetes.io/name=coder -n \u003cnamespace\u003e --previous","chunkId":"install/upgrade-best-practices#kubernetes-liveness-probes-and-long-running-migrations"},{"kind":"code","literal":"kubectl edit deployment coder","chunkId":"install/upgrade-best-practices#kubernetes-liveness-probes-and-long-running-migrations"},{"kind":"code","literal":"CrashLoopBackOff","chunkId":"install/upgrade-best-practices#kubernetes-liveness-probes-and-long-running-migrations"},{"kind":"code","literal":"Liveness probe failed","chunkId":"install/upgrade-best-practices#kubernetes-liveness-probes-and-long-running-migrations"},{"kind":"code","literal":"livenessProbe","chunkId":"install/upgrade-best-practices#kubernetes-liveness-probes-and-long-running-migrations"},{"kind":"value","literal":"v2.30.0","chunkId":"install/upgrade-best-practices#kubernetes-liveness-probes-and-long-running-migrations"},{"kind":"value","literal":"artifacthub.io","chunkId":"install/upgrade-best-practices#kubernetes-liveness-probes-and-long-running-migrations"},{"kind":"value","literal":"coder.livenessProbe","chunkId":"install/upgrade-best-practices#kubernetes-liveness-probes-and-long-running-migrations"}]
sources: [{"chunkId":"install/upgrade-best-practices#kubernetes-liveness-probes-and-long-running-migrations","url":"/docs/install/upgrade-best-practices#kubernetes-liveness-probes-and-long-running-migrations","anchor":"kubernetes-liveness-probes-and-long-running-migrations"}]
---

Explains that Kubernetes liveness probes can kill pods during long-running migrations, that they are disabled by default in recent chart versions, and how to diagnose probe-caused restarts and disable probes before upgrading.
