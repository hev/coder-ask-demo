---
id: "tutorials/reverse-proxy-nginx#configure-nginx"
title: "Use NGINX as a Reverse Proxy"
heading: "Configure nginx"
group: "Tutorials"
order: 2689
url: "/docs/tutorials/reverse-proxy-nginx#configure-nginx"
anchor: "configure-nginx"
terms: ["configure","nginx","provides","server","block","redirects","http","https","proxies","coder","local","address","websocket","upgrade","forwarding","headers","sets","hsts","certificate","paths","tested","config","check","sudo","nano","sites","available","example","edit","file","following","content","servername","configuration","listen","scheme","return","host","requesturi","ipv6only"]
hash: "4749c83f4a21f90d8aeba43fd74a30d56ad8e81d82097b396aa29706248a2879"
mode: "agent-primary"
facts: [{"kind":"code","literal":"sudo nano /etc/nginx/sites-available/coder.example.com","chunkId":"tutorials/reverse-proxy-nginx#configure-nginx"},{"kind":"code","literal":"sudo nginx -t","chunkId":"tutorials/reverse-proxy-nginx#configure-nginx"},{"kind":"code","literal":"coder.example.com","chunkId":"tutorials/reverse-proxy-nginx#configure-nginx"}]
sources: [{"chunkId":"tutorials/reverse-proxy-nginx#configure-nginx","url":"/docs/tutorials/reverse-proxy-nginx#configure-nginx","anchor":"configure-nginx"}]
---

Provides the NGINX server block that redirects HTTP to HTTPS, proxies to Coder's local address with websocket upgrade and forwarding headers, sets HSTS and certificate paths, and is tested with the NGINX config check.
