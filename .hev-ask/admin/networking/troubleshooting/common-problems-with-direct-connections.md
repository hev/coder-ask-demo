---
id: "admin/networking/troubleshooting#common-problems-with-direct-connections"
title: "Troubleshooting"
heading: "Common Problems with Direct Connections"
group: "Administration"
order: 301
url: "/docs/admin/networking/troubleshooting#common-problems-with-direct-connections"
anchor: "common-problems-with-direct-connections"
terms: ["common","problems","direct","connections","lists","causes","failed","degraded","diagnose","ping","command","disabled","deployment","wide","traffic","blocked","firewalls","hard","both","ends","missing","stun","servers","endpoint","blocking","unknown","vpns","interfering","hairpinning","interface","provides","remedies","such","firewall","exceptions","internal","server","falling","back","relayed"]
hash: "b0c946cd06ebba08ff280f5f356daa25b12876c08c64aac7290667c8c732f021"
mode: "agent-primary"
facts: [{"kind":"code","literal":"$ coder ping my-workspace\n...\nPossible client-side issues with direct connection:\n\n - Network interface utun0 has MTU 1280 (less than 1378), which may degrade the quality of direct connections or render them unusable.","chunkId":"admin/networking/troubleshooting#common-problems-with-direct-connections"},{"kind":"code","literal":"CODER_BLOCK_DIRECT","chunkId":"admin/networking/troubleshooting#common-problems-with-direct-connections"},{"kind":"code","literal":"--block-direct-connections","chunkId":"admin/networking/troubleshooting#common-problems-with-direct-connections"},{"kind":"code","literal":"coder ping","chunkId":"admin/networking/troubleshooting#common-problems-with-direct-connections"}]
sources: [{"chunkId":"admin/networking/troubleshooting#common-problems-with-direct-connections","url":"/docs/admin/networking/troubleshooting#common-problems-with-direct-connections","anchor":"common-problems-with-direct-connections"}]
---

Lists common causes of failed or degraded direct connections and how to diagnose each with the ping command: direct connections disabled deployment-wide, UDP traffic blocked by firewalls, hard NAT on both ends, missing STUN servers, endpoint firewalls blocking unknown traffic, VPNs interfering with hairpinning, and a low interface MTU. Provides remedies such as firewall exceptions, an internal STUN server, or falling back to relayed DERP traffic.
