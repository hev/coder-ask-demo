---
id: "admin/networking/stun#overview"
title: "STUN and NAT"
heading: "Overview"
group: "Administration"
order: 299
url: "/docs/admin/networking/stun#overview"
anchor: "overview"
terms: ["overview","gives","high","level","traversal","needed","client","agent","usually","different","private","networks","whose","source","addresses","change","outside","network","stun","solves","through","discovery","public","coordination","information","coder","server","crafted","packets","resulting","direct","connection","12345","54321","port","tailscale","order","application","connect","another"]
hash: "3884ded6e0a15df88364be2e461953e19b2ed6359708fd7a67ba27eef169f950"
mode: "agent-primary"
facts: [{"kind":"code","literal":"192.168.1.0/24","chunkId":"admin/networking/stun#overview"},{"kind":"code","literal":"192.168.1.X:12345","chunkId":"admin/networking/stun#overview"},{"kind":"code","literal":"12.3.4.56:54321","chunkId":"admin/networking/stun#overview"},{"kind":"code","literal":"ip:port","chunkId":"admin/networking/stun#overview"},{"kind":"value","literal":"e.g","chunkId":"admin/networking/stun#overview"},{"kind":"value","literal":"tailscale.com","chunkId":"admin/networking/stun#overview"}]
sources: [{"chunkId":"admin/networking/stun#overview","url":"/docs/admin/networking/stun#overview","anchor":"overview"}]
---

Gives a high-level overview of why NAT traversal is needed (client and agent usually sit in different private networks whose source addresses change outside the network) and how STUN solves it through discovery of public addresses, coordination of that information through the Coder server, NAT traversal with crafted packets, and the resulting direct connection.
