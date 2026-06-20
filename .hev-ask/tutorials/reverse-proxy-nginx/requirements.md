---
id: "tutorials/reverse-proxy-nginx#requirements"
title: "Use NGINX as a Reverse Proxy"
heading: "Requirements"
group: "Tutorials"
order: 2694
url: "/docs/tutorials/reverse-proxy-nginx#requirements"
anchor: "requirements"
terms: ["requirements","lists","prerequisites","nginx","setup","configure","coder","http","address","access","wildcard","point","records","server","install","stop","service","before","configuring","3000","https","example","sudo","systemctl","start","deployment","sure","following","configuration","values","coderhttpaddress","coderaccessurl","coderwildcardaccessurl","throughout","guide","replace","domain","intend","provider","public"]
hash: "8c95889fef4d6804ea1277da2cc6b0c60f7f4701998eb6690f3fa52506673fb3"
mode: "agent-primary"
facts: [{"kind":"code","literal":"CODER_HTTP_ADDRESS=127.0.0.1:3000\n   CODER_ACCESS_URL=https://coder.example.com\n   CODER_WILDCARD_ACCESS_URL=*.coder.example.com","chunkId":"tutorials/reverse-proxy-nginx#requirements"},{"kind":"code","literal":"sudo apt install nginx","chunkId":"tutorials/reverse-proxy-nginx#requirements"},{"kind":"code","literal":"sudo systemctl stop nginx","chunkId":"tutorials/reverse-proxy-nginx#requirements"},{"kind":"code","literal":"coder.example.com","chunkId":"tutorials/reverse-proxy-nginx#requirements"},{"kind":"code","literal":"*.coder.example.com","chunkId":"tutorials/reverse-proxy-nginx#requirements"}]
sources: [{"chunkId":"tutorials/reverse-proxy-nginx#requirements","url":"/docs/tutorials/reverse-proxy-nginx#requirements","anchor":"requirements"}]
---

Lists prerequisites for the NGINX setup: configure Coder's HTTP address, access URL, and wildcard access URL; point DNS records at the server; install NGINX; and stop the NGINX service before configuring.
