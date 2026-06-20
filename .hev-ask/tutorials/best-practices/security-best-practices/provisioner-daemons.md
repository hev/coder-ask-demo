---
id: "tutorials/best-practices/security-best-practices#provisioner-daemons"
title: "Security - best practices"
heading: "Provisioner daemons"
group: "Tutorials"
order: 2591
url: "/docs/tutorials/best-practices/security-best-practices#provisioner-daemons"
anchor: "provisioner-daemons"
terms: ["provisioner","daemons","securing","hold","powerful","cloud","credentials","prefer","external","located","workspaces","infrastructure","provided","tightly","scoped","authenticate","coder","keys","scope","cluster","contain","compromise","plus","full","disk","encryption","since","temporarily","persist","sensitive","state","https","kubernetes","docs","amazon","roles","html","google","deployed","give"]
hash: "0cd925555b798efbad7ba9d2b59a997b8254533d4de7a8e29bf322a18d398117"
mode: "agent-primary"
facts: [{"kind":"code","literal":"https://","chunkId":"tutorials/best-practices/security-best-practices#provisioner-daemons"},{"kind":"value","literal":"kubernetes.io","chunkId":"tutorials/best-practices/security-best-practices#provisioner-daemons"},{"kind":"value","literal":"docs.aws.amazon.com","chunkId":"tutorials/best-practices/security-best-practices#provisioner-daemons"},{"kind":"value","literal":"iam-roles-for-amazon-ec2.html","chunkId":"tutorials/best-practices/security-best-practices#provisioner-daemons"},{"kind":"value","literal":"cloud.google.com","chunkId":"tutorials/best-practices/security-best-practices#provisioner-daemons"}]
sources: [{"chunkId":"tutorials/best-practices/security-best-practices#provisioner-daemons","url":"/docs/tutorials/best-practices/security-best-practices#provisioner-daemons","anchor":"provisioner-daemons"}]
---

Securing provisioner daemons, which hold powerful cloud credentials: prefer external daemons co-located with workspaces using infrastructure-provided, tightly scoped credentials; authenticate to Coder with scoped keys; tag and scope per cluster to contain compromise; and use TLS plus full-disk encryption since daemons temporarily persist sensitive state.
