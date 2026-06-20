---
id: "tutorials/best-practices/speed-up-templates#provisioners"
title: "Speed up your workspaces"
heading: "Provisioners"
group: "Tutorials"
order: 2598
url: "/docs/tutorials/best-practices/speed-up-templates#provisioners"
anchor: "provisioners"
terms: ["provisioners","coder","server","ships","built","provisioner","daemons","handle","time","queuing","builds","busy","raise","count","about","five","replica","tune","memory","moving","external","high","availability","higher","throughput","resources","limits","requests","coderd","values","yaml","github","default","provides","three","controlled","coderprovisionerdaemons","config","option","daemon"]
hash: "4d10666aeb6ac4cc998add11471318c50e0718643d8fecdc883f885082bf9a39"
mode: "agent-primary"
facts: [{"kind":"code","literal":"…\n  resources:\n    limits:\n      cpu: \"0.25\"\n      memory: \"1Gi\"\n    requests:\n      cpu: \"0.25\"\n      memory: \"1Gi\"\n…","chunkId":"tutorials/best-practices/speed-up-templates#provisioners"},{"kind":"code","literal":"coder server","chunkId":"tutorials/best-practices/speed-up-templates#provisioners"},{"kind":"code","literal":"CODER_PROVISIONER_DAEMONS","chunkId":"tutorials/best-practices/speed-up-templates#provisioners"},{"kind":"code","literal":"coderd","chunkId":"tutorials/best-practices/speed-up-templates#provisioners"},{"kind":"flag","literal":"--provisioner-daemons","chunkId":"tutorials/best-practices/speed-up-templates#provisioners"},{"kind":"value","literal":"values.yaml","chunkId":"tutorials/best-practices/speed-up-templates#provisioners"},{"kind":"value","literal":"github.com","chunkId":"tutorials/best-practices/speed-up-templates#provisioners"}]
sources: [{"chunkId":"tutorials/best-practices/speed-up-templates#provisioners","url":"/docs/tutorials/best-practices/speed-up-templates#provisioners","anchor":"provisioners"}]
---

Coder Server ships with built-in provisioner daemons that each handle one job at a time, queuing builds when busy; you can raise the built-in count (up to about five per replica) and tune provisioner CPU/memory, moving to external provisioners and high availability for higher throughput.
