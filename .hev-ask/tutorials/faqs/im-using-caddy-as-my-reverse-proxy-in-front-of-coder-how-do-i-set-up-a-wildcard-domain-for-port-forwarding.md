---
id: "tutorials/faqs#im-using-caddy-as-my-reverse-proxy-in-front-of-coder-how-do-i-set-up-a-wildcard-domain-for-port-forwarding"
title: "FAQs"
heading: "I'm using Caddy as my reverse proxy in front of Coder. How do I set up a wildcard domain for port forwarding?"
group: "Tutorials"
order: 2635
url: "/docs/tutorials/faqs#im-using-caddy-as-my-reverse-proxy-in-front-of-coder-how-do-i-set-up-a-wildcard-domain-for-port-forwarding"
anchor: "im-using-caddy-as-my-reverse-proxy-in-front-of-coder-how-do-i-set-up-a-wildcard-domain-for-port-forwarding"
terms: ["caddy","reverse","proxy","front","coder","wildcard","domain","port","forwarding","describes","setting","certificates","building","source","provider","plugin","replacing","binary","updating","caddyfile","both","apex","domains","acme","issuer","credentials","example","3000","email","user","googleclouddns","project","github","requires","create","involves","added","google","cloud","here"]
hash: "2dd248e10e808b000d11e043aee3391d02674b334dd346fb097c1b0132b0f783"
mode: "agent-primary"
facts: [{"kind":"code","literal":"*.coder.example.com, coder.example.com {\n\n  reverse_proxy 127.0.0.1:3000\n\n  tls {\n    issuer acme {\n      email user@example.com\n      dns googleclouddns {\n        gcp_project my-gcp-project\n      }\n    }\n  }\n\n}","chunkId":"tutorials/faqs#im-using-caddy-as-my-reverse-proxy-in-front-of-coder-how-do-i-set-up-a-wildcard-domain-for-port-forwarding"},{"kind":"code","literal":"usr/bin","chunkId":"tutorials/faqs#im-using-caddy-as-my-reverse-proxy-in-front-of-coder-how-do-i-set-up-a-wildcard-domain-for-port-forwarding"},{"kind":"value","literal":"github.com","chunkId":"tutorials/faqs#im-using-caddy-as-my-reverse-proxy-in-front-of-coder-how-do-i-set-up-a-wildcard-domain-for-port-forwarding"},{"kind":"value","literal":"e.g","chunkId":"tutorials/faqs#im-using-caddy-as-my-reverse-proxy-in-front-of-coder-how-do-i-set-up-a-wildcard-domain-for-port-forwarding"}]
sources: [{"chunkId":"tutorials/faqs#im-using-caddy-as-my-reverse-proxy-in-front-of-coder-how-do-i-set-up-a-wildcard-domain-for-port-forwarding","url":"/docs/tutorials/faqs#im-using-caddy-as-my-reverse-proxy-in-front-of-coder-how-do-i-set-up-a-wildcard-domain-for-port-forwarding","anchor":"im-using-caddy-as-my-reverse-proxy-in-front-of-coder-how-do-i-set-up-a-wildcard-domain-for-port-forwarding"}]
---

Describes setting up wildcard certificates with Caddy for port forwarding by building Caddy from source with the DNS-provider plugin, replacing the binary, and updating the Caddyfile to reverse-proxy both the apex and wildcard domains with an ACME issuer using DNS credentials.
