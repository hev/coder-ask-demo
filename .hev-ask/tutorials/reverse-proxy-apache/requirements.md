---
id: "tutorials/reverse-proxy-apache#requirements"
title: "Use Apache as a Reverse Proxy"
heading: "Requirements"
group: "Tutorials"
order: 2683
url: "/docs/tutorials/reverse-proxy-apache#requirements"
anchor: "requirements"
terms: ["requirements","lists","prerequisites","apache","setup","configure","coder","http","address","access","wildcard","point","records","server","install","enable","proxy","rewrite","modules","disable","default","site","3000","https","example","sudo","apache2","a2enmod","a2dissite","conf","systemctl","stop","start","deployment","sure","following","configuration","values","coderhttpaddress","coderaccessurl"]
hash: "ffc8adee9dd4eedac99563db7e307a915e57ed4fabcd0de99920e88f3fa608ed"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_HTTP_ADDRESS=127.0.0.1:3000\n   CODER_ACCESS_URL=https://coder.example.com\n   CODER_WILDCARD_ACCESS_URL=*coder.example.com","chunkId":"tutorials/reverse-proxy-apache#requirements"},{"kind":"code","literal":"sudo apt install apache2","chunkId":"tutorials/reverse-proxy-apache#requirements"},{"kind":"code","literal":"sudo a2enmod proxy\n   sudo a2enmod proxy_http\n   sudo a2enmod ssl\n   sudo a2enmod rewrite","chunkId":"tutorials/reverse-proxy-apache#requirements"},{"kind":"code","literal":"sudo a2dissite 000-default.conf\n   sudo systemctl stop apache2","chunkId":"tutorials/reverse-proxy-apache#requirements"},{"kind":"code","literal":"coder.example.com","chunkId":"tutorials/reverse-proxy-apache#requirements"},{"kind":"code","literal":"*.coder.example.com","chunkId":"tutorials/reverse-proxy-apache#requirements"}]
sources: [{"chunkId":"tutorials/reverse-proxy-apache#requirements","url":"/docs/tutorials/reverse-proxy-apache#requirements","anchor":"requirements"}]
---

Lists prerequisites for the Apache setup: configure Coder's HTTP address, access URL, and wildcard access URL; point DNS records at the server; install Apache; enable the proxy, SSL, and rewrite modules; and disable the default site.
