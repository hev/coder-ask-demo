---
id: "admin/networking/stun#examples"
title: "STUN and NAT"
heading: "Examples"
group: "Administration"
order: 297
url: "/docs/admin/networking/stun#examples"
anchor: "examples"
terms: ["examples","walks","through","three","connection","scenarios","direct","connections","within","same","network","without","stun","across","separate","networks","client","agent","public","server","exchange","addresses","coder","more","complex","case","requiring","hairpinning","deploying","internal","helps","establish","githubusercontent","stun1","stun2","stun3","example","both","located","assuming"]
hash: "916519d37ad5d465047e794fb873f820bf97d23cf17a2b6b57af2d46d3c7f77e"
mode: "agent-primary"
facts: [{"kind":"code","literal":"192.168.21.0/24","chunkId":"admin/networking/stun#examples"},{"kind":"code","literal":"172.16.1.2","chunkId":"admin/networking/stun#examples"},{"kind":"code","literal":"12.34.56.7","chunkId":"admin/networking/stun#examples"},{"kind":"code","literal":"172.16.1.254","chunkId":"admin/networking/stun#examples"},{"kind":"value","literal":"raw.githubusercontent.com","chunkId":"admin/networking/stun#examples"},{"kind":"value","literal":"v2.34.3","chunkId":"admin/networking/stun#examples"},{"kind":"value","literal":"stun1.png","chunkId":"admin/networking/stun#examples"},{"kind":"value","literal":"stun2.1.png","chunkId":"admin/networking/stun#examples"},{"kind":"value","literal":"stun2.2.png","chunkId":"admin/networking/stun#examples"},{"kind":"value","literal":"stun3.png","chunkId":"admin/networking/stun#examples"}]
sources: [{"chunkId":"admin/networking/stun#examples","url":"/docs/admin/networking/stun#examples","anchor":"examples"}]
---

Walks through three connection scenarios: direct connections within the same network without NAT or STUN; direct connections across separate networks where client and agent each use a public STUN server and exchange addresses through the Coder server; and a more complex VPN-and-NAT case requiring hairpinning, where deploying an internal STUN server helps establish direct connections.
