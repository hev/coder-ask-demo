---
id: "tutorials/reverse-proxy-nginx#refresh-certificates-automatically"
title: "Use NGINX as a Reverse Proxy"
heading: "Refresh certificates automatically"
group: "Tutorials"
order: 2693
url: "/docs/tutorials/reverse-proxy-nginx#refresh-certificates-automatically"
anchor: "refresh-certificates-automatically"
terms: ["refresh","certificates","automatically","sets","automatic","certificate","renewal","executable","weekly","cron","runs","certbot","renew","sudo","touch","chmod","create","file","make","code"]
hash: "b19dc2a2871dc568ee475a229952d0167d38c7789a5a1d5311e896d83faa9e56"
mode: "agent-primary"
facts: [{"kind":"code","literal":"sudo touch /etc/cron.weekly/certbot","chunkId":"tutorials/reverse-proxy-nginx#refresh-certificates-automatically"},{"kind":"code","literal":"sudo chmod +x /etc/cron.weekly/certbot","chunkId":"tutorials/reverse-proxy-nginx#refresh-certificates-automatically"},{"kind":"code","literal":"#!/bin/sh\n   sudo certbot renew -q","chunkId":"tutorials/reverse-proxy-nginx#refresh-certificates-automatically"},{"kind":"code","literal":"/etc/cron.weekly","chunkId":"tutorials/reverse-proxy-nginx#refresh-certificates-automatically"}]
sources: [{"chunkId":"tutorials/reverse-proxy-nginx#refresh-certificates-automatically","url":"/docs/tutorials/reverse-proxy-nginx#refresh-certificates-automatically","anchor":"refresh-certificates-automatically"}]
---

Sets up automatic certificate renewal via an executable weekly cron job that runs certbot renew.
