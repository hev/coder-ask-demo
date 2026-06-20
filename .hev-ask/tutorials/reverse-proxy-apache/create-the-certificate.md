---
id: "tutorials/reverse-proxy-apache#create-the-certificate"
title: "Use Apache as a Reverse Proxy"
heading: "Create the certificate"
group: "Tutorials"
order: 2680
url: "/docs/tutorials/reverse-proxy-apache#create-the-certificate"
anchor: "create-the-certificate"
terms: ["create","certificate","shows","generating","wildcard","certbot","provider","plugin","credentials","file","apex","domains","sudo","certonly","cloudflare","secrets","coder","example"]
hash: "c07b25324cdf457d1b552fd2855d07fbb1c4f39da8d3fad048122072f355c734"
mode: "agent-primary"
facts: [{"kind":"code","literal":"sudo certbot certonly --dns-cloudflare --dns-cloudflare-credentials ~/.secrets/certbot/cloudflare.ini -d coder.example.com -d *.coder.example.com","chunkId":"tutorials/reverse-proxy-apache#create-the-certificate"}]
sources: [{"chunkId":"tutorials/reverse-proxy-apache#create-the-certificate","url":"/docs/tutorials/reverse-proxy-apache#create-the-certificate","anchor":"create-the-certificate"}]
---

Shows generating a wildcard certificate with certbot using the DNS-provider plugin and credentials file for the apex and wildcard domains.
