---
id: "tutorials/reverse-proxy-caddy#generating-wildcard-certificates"
title: "Use Caddy as a Reverse Proxy"
heading: "Generating wildcard certificates"
group: "Tutorials"
order: 2685
url: "/docs/tutorials/reverse-proxy-caddy#generating-wildcard-certificates"
anchor: "generating-wildcard-certificates"
terms: ["generating","wildcard","certificates","explains","caddy","default","demand","adds","latency","users","subdomains","production","deployments","should","certificate","installing","custom","build","provider","module","adding","challenge","credentials","caddyfile","route53","cloudflare","examples","issuer","acme","email","example","retries","profile","real","access","secret","token","region","east","app1"]
hash: "f86f08724a27fbb59961f36eea29de80b71c52dd881d6e1a5575b67db879b25d"
mode: "agent-primary"
facts: [{"kind":"code","literal":"tls {\n   -  on_demand\n   -  issuer acme {\n   -      email email@example.com\n   -  }\n\n   +  dns route53 {\n   +     max_retries 10\n   +     aws_profile \"real-profile\"\n   +     access_key_id \"AKI...\"\n   +     secret_access_key \"wJa...\"\n   +     token \"TOKEN...\"\n   +     region \"us-east-1\"\n   +  }\n   }","chunkId":"tutorials/reverse-proxy-caddy#generating-wildcard-certificates"},{"kind":"code","literal":"tls {\n   -  on_demand\n   -  issuer acme {\n   -      email email@example.com\n   -  }\n\n   +  dns cloudflare CLOUDFLARE_API_TOKEN\n   }","chunkId":"tutorials/reverse-proxy-caddy#generating-wildcard-certificates"},{"kind":"code","literal":"app1.coder.example.com","chunkId":"tutorials/reverse-proxy-caddy#generating-wildcard-certificates"},{"kind":"code","literal":"app2.coder.example.com","chunkId":"tutorials/reverse-proxy-caddy#generating-wildcard-certificates"},{"kind":"code","literal":"compose.yaml","chunkId":"tutorials/reverse-proxy-caddy#generating-wildcard-certificates"},{"kind":"code","literal":"Caddyfile","chunkId":"tutorials/reverse-proxy-caddy#generating-wildcard-certificates"},{"kind":"value","literal":"caddyserver.com","chunkId":"tutorials/reverse-proxy-caddy#generating-wildcard-certificates"},{"kind":"value","literal":"e.g","chunkId":"tutorials/reverse-proxy-caddy#generating-wildcard-certificates"},{"kind":"value","literal":"github.com","chunkId":"tutorials/reverse-proxy-caddy#generating-wildcard-certificates"},{"kind":"value","literal":"developers.cloudflare.com","chunkId":"tutorials/reverse-proxy-caddy#generating-wildcard-certificates"}]
sources: [{"chunkId":"tutorials/reverse-proxy-caddy#generating-wildcard-certificates","url":"/docs/tutorials/reverse-proxy-caddy#generating-wildcard-certificates","anchor":"generating-wildcard-certificates"}]
---

Explains that Caddy's default on-demand TLS adds latency when users hit new subdomains, so production deployments should use a wildcard certificate by installing a custom Caddy build with the DNS-provider module and adding DNS-challenge credentials to the Caddyfile (with Route53 and Cloudflare examples).
