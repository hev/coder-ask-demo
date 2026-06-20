---
id: "tutorials/reverse-proxy-apache#configure-apache"
title: "Use Apache as a Reverse Proxy"
heading: "Configure Apache"
group: "Tutorials"
order: 2678
url: "/docs/tutorials/reverse-proxy-apache#configure-apache"
anchor: "configure-apache"
terms: ["configure","apache","provides","virtual","host","configuration","redirects","http","https","proxies","coder","local","address","websocket","upgrades","certificate","paths","explains","enabling","site","restarting","sudo","nano","apache2","sites","available","conf","a2ensite","systemctl","restart","3000","example","assumes","running","locally","subdomain","create","following","content","redirect"]
hash: "b0e1d6e014479c9dde9b0cca65a5617f184a4f87ec5c08d9248c7ddb41d98797"
mode: "agent-primary"
facts: [{"kind":"code","literal":"sudo nano /etc/apache2/sites-available/coder.conf","chunkId":"tutorials/reverse-proxy-apache#configure-apache"},{"kind":"code","literal":"sudo a2ensite coder.conf","chunkId":"tutorials/reverse-proxy-apache#configure-apache"},{"kind":"code","literal":"sudo systemctl restart apache2","chunkId":"tutorials/reverse-proxy-apache#configure-apache"},{"kind":"code","literal":"127.0.0.1:3000","chunkId":"tutorials/reverse-proxy-apache#configure-apache"},{"kind":"code","literal":"coder.example.com","chunkId":"tutorials/reverse-proxy-apache#configure-apache"}]
sources: [{"chunkId":"tutorials/reverse-proxy-apache#configure-apache","url":"/docs/tutorials/reverse-proxy-apache#configure-apache","anchor":"configure-apache"}]
---

Provides an Apache virtual-host configuration that redirects HTTP to HTTPS, proxies to Coder's local address with websocket upgrades and certificate paths, and explains enabling the site and restarting Apache.
