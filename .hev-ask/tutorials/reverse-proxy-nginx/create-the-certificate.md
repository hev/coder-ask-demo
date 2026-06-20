---
id: "tutorials/reverse-proxy-nginx#create-the-certificate"
title: "Use NGINX as a Reverse Proxy"
heading: "Create the certificate"
group: "Tutorials"
order: 2691
url: "/docs/tutorials/reverse-proxy-nginx#create-the-certificate"
anchor: "create-the-certificate"
terms: ["create","certificate","shows","generating","wildcard","certbot","provider","plugin","credentials","file","apex","domains","sudo","certonly","cloudflare","secrets","coder","example"]
hash: "c235ec428c565ced8930e2ddc64b00ba2631aa792c7eaf66d6ff9441b65f7dff"
mode: "agent-primary"
facts: [{"kind":"code","literal":"sudo certbot certonly --dns-cloudflare --dns-cloudflare-credentials ~/.secrets/certbot/cloudflare.ini -d coder.example.com -d *.coder.example.com","chunkId":"tutorials/reverse-proxy-nginx#create-the-certificate"}]
sources: [{"chunkId":"tutorials/reverse-proxy-nginx#create-the-certificate","url":"/docs/tutorials/reverse-proxy-nginx#create-the-certificate","anchor":"create-the-certificate"}]
---

Shows generating a wildcard certificate with certbot using the DNS-provider plugin and credentials file for the apex and wildcard domains.
