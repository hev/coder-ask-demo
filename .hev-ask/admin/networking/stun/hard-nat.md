---
id: "admin/networking/stun#hard-nat"
title: "STUN and NAT"
heading: "Hard NAT"
group: "Administration"
order: 298
url: "/docs/admin/networking/stun#hard-nat"
anchor: "hard-nat"
terms: ["hard","explains","nats","different","port","forwarding","stun","server","peers","discovered","address","wrong","direct","connections","fail","both","behind","meets","firewall","fallback","derp","offers","mitigations","including","avoiding","clients","adjusting","firewalls","reconfiguring","specific","networking","behave","easy","coder","masquerade","randomizesnat","none","node","tailscale","docs"]
hash: "776d41acf79fb9d255a64c44bff29c5ba5539f88776348206134af98388c8683"
mode: "agent-primary"
facts: [{"kind":"code","literal":"coder","chunkId":"admin/networking/stun#hard-nat"},{"kind":"code","literal":"coder.exe","chunkId":"admin/networking/stun#hard-nat"},{"kind":"code","literal":"MASQUERADE","chunkId":"admin/networking/stun#hard-nat"},{"kind":"code","literal":"AWS_VPC_K8S_CNI_RANDOMIZESNAT=none","chunkId":"admin/networking/stun#hard-nat"},{"kind":"code","literal":"aws-node","chunkId":"admin/networking/stun#hard-nat"},{"kind":"value","literal":"tailscale.com","chunkId":"admin/networking/stun#hard-nat"},{"kind":"value","literal":"e.g","chunkId":"admin/networking/stun#hard-nat"},{"kind":"value","literal":"docs.aws.amazon.com","chunkId":"admin/networking/stun#hard-nat"},{"kind":"value","literal":"vpc-nat-gateway.html","chunkId":"admin/networking/stun#hard-nat"},{"kind":"value","literal":"github.com","chunkId":"admin/networking/stun#hard-nat"}]
sources: [{"chunkId":"admin/networking/stun#hard-nat","url":"/docs/admin/networking/stun#hard-nat","anchor":"hard-nat"}]
---

Explains hard NATs, which use a different port when forwarding to the STUN server than to peers, so the discovered address has the wrong port. Direct connections may fail when both peers are behind hard NATs or when a hard NAT meets a firewall, with fallback to DERP; offers mitigations including avoiding hard NATs on clients, adjusting firewalls, and reconfiguring specific AWS NAT and EKS networking to behave as easy NATs.
