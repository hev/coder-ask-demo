---
id: "tutorials/reverse-proxy-apache#refresh-certificates-automatically"
title: "Use Apache as a Reverse Proxy"
heading: "Refresh certificates automatically"
group: "Tutorials"
order: 2682
url: "/docs/tutorials/reverse-proxy-apache#refresh-certificates-automatically"
anchor: "refresh-certificates-automatically"
terms: ["refresh","certificates","automatically","sets","automatic","certificate","renewal","adding","executable","weekly","cron","runs","certbot","renew","after","coder","reachable","domain","sudo","touch","chmod","https","example","create","file","make","code","should","able","access"]
hash: "b4e44aa30c32ebaf265290abf028925bee885e829c9a81bc5a824ec357e59073"
mode: "agent-primary"
facts: [{"kind":"code","literal":"sudo touch /etc/cron.weekly/certbot","chunkId":"tutorials/reverse-proxy-apache#refresh-certificates-automatically"},{"kind":"code","literal":"sudo chmod +x /etc/cron.weekly/certbot","chunkId":"tutorials/reverse-proxy-apache#refresh-certificates-automatically"},{"kind":"code","literal":"#!/bin/sh\n   sudo certbot renew -q","chunkId":"tutorials/reverse-proxy-apache#refresh-certificates-automatically"},{"kind":"code","literal":"/etc/cron.weekly","chunkId":"tutorials/reverse-proxy-apache#refresh-certificates-automatically"},{"kind":"code","literal":"https://coder.example.com","chunkId":"tutorials/reverse-proxy-apache#refresh-certificates-automatically"},{"kind":"value","literal":"e.g","chunkId":"tutorials/reverse-proxy-apache#refresh-certificates-automatically"}]
sources: [{"chunkId":"tutorials/reverse-proxy-apache#refresh-certificates-automatically","url":"/docs/tutorials/reverse-proxy-apache#refresh-certificates-automatically","anchor":"refresh-certificates-automatically"}]
---

Sets up automatic certificate renewal by adding an executable weekly cron job that runs certbot renew, after which Coder is reachable at your domain.
