---
id: "tutorials/reverse-proxy-apache#create-dns-provider-credentials"
title: "Use Apache as a Reverse Proxy"
heading: "Create DNS provider credentials"
group: "Tutorials"
order: 2679
url: "/docs/tutorials/reverse-proxy-apache#create-dns-provider-credentials"
anchor: "create-dns-provider-credentials"
terms: ["create","provider","credentials","explains","creating","cloudflare","example","certificate","challenge","storing","file","restricted","permissions","token","mkdir","secrets","certbot","touch","nano","sudo","chmod","readthedocs","html","developers","assumes","other","providers","refer","documentation","following","zone","edit","content","dnscloudflareapitoken","yourapitoken","correct"]
hash: "20e85796390cd3d34c2a8a15c2110c59f6c55e960797848ac549a45c1d4f5c29"
mode: "agent-primary"
facts: [{"kind":"code","literal":"dns_cloudflare_api_token = YOUR_API_TOKEN","chunkId":"tutorials/reverse-proxy-apache#create-dns-provider-credentials"},{"kind":"code","literal":"mkdir -p ~/.secrets/certbot\n   touch ~/.secrets/certbot/cloudflare.ini\n   nano ~/.secrets/certbot/cloudflare.ini","chunkId":"tutorials/reverse-proxy-apache#create-dns-provider-credentials"},{"kind":"code","literal":"sudo chmod 600 ~/.secrets/certbot/cloudflare.ini","chunkId":"tutorials/reverse-proxy-apache#create-dns-provider-credentials"},{"kind":"code","literal":".secrets/certbot/cloudflare.ini","chunkId":"tutorials/reverse-proxy-apache#create-dns-provider-credentials"},{"kind":"value","literal":"eff-certbot.readthedocs.io","chunkId":"tutorials/reverse-proxy-apache#create-dns-provider-credentials"},{"kind":"value","literal":"using.html","chunkId":"tutorials/reverse-proxy-apache#create-dns-provider-credentials"},{"kind":"value","literal":"e.g","chunkId":"tutorials/reverse-proxy-apache#create-dns-provider-credentials"},{"kind":"value","literal":"developers.cloudflare.com","chunkId":"tutorials/reverse-proxy-apache#create-dns-provider-credentials"}]
sources: [{"chunkId":"tutorials/reverse-proxy-apache#create-dns-provider-credentials","url":"/docs/tutorials/reverse-proxy-apache#create-dns-provider-credentials","anchor":"create-dns-provider-credentials"}]
---

Explains creating DNS-provider API credentials (using Cloudflare as the example) for the certificate challenge, storing them in a credentials file with restricted permissions.
