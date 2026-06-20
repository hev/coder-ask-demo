---
id: "tutorials/reverse-proxy-nginx#create-dns-provider-credentials"
title: "Use NGINX as a Reverse Proxy"
heading: "Create DNS provider credentials"
group: "Tutorials"
order: 2690
url: "/docs/tutorials/reverse-proxy-nginx#create-dns-provider-credentials"
anchor: "create-dns-provider-credentials"
terms: ["create","provider","credentials","explains","creating","cloudflare","example","certificate","challenge","storing","file","restricted","permissions","token","mkdir","secrets","certbot","touch","nano","sudo","chmod","readthedocs","html","developers","assumes","other","providers","refer","documentation","following","zone","edit","content","dnscloudflareapitoken","yourapitoken","correct"]
hash: "68b61ffc34cabe685580c411400fc18013915da121aa4c2dea8181df7b61d990"
mode: "agent-primary"
facts: [{"kind":"code","literal":"dns_cloudflare_api_token = YOUR_API_TOKEN","chunkId":"tutorials/reverse-proxy-nginx#create-dns-provider-credentials"},{"kind":"code","literal":"mkdir -p ~/.secrets/certbot\n   touch ~/.secrets/certbot/cloudflare.ini\n   nano ~/.secrets/certbot/cloudflare.ini","chunkId":"tutorials/reverse-proxy-nginx#create-dns-provider-credentials"},{"kind":"code","literal":"sudo chmod 600 ~/.secrets/certbot/cloudflare.ini","chunkId":"tutorials/reverse-proxy-nginx#create-dns-provider-credentials"},{"kind":"code","literal":".secrets/certbot/cloudflare.ini","chunkId":"tutorials/reverse-proxy-nginx#create-dns-provider-credentials"},{"kind":"value","literal":"eff-certbot.readthedocs.io","chunkId":"tutorials/reverse-proxy-nginx#create-dns-provider-credentials"},{"kind":"value","literal":"using.html","chunkId":"tutorials/reverse-proxy-nginx#create-dns-provider-credentials"},{"kind":"value","literal":"e.g","chunkId":"tutorials/reverse-proxy-nginx#create-dns-provider-credentials"},{"kind":"value","literal":"developers.cloudflare.com","chunkId":"tutorials/reverse-proxy-nginx#create-dns-provider-credentials"}]
sources: [{"chunkId":"tutorials/reverse-proxy-nginx#create-dns-provider-credentials","url":"/docs/tutorials/reverse-proxy-nginx#create-dns-provider-credentials","anchor":"create-dns-provider-credentials"}]
---

Explains creating DNS-provider API credentials (Cloudflare example) for the certificate challenge and storing them in a credentials file with restricted permissions.
